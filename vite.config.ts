import { defineConfig, loadEnv, type PluginOption } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

async function readJsonBody(req: AsyncIterable<Buffer | string>): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") as Record<string, unknown>;
}

// Dev-only middleware so /api/chat and /api/contact also work with `vite dev`
// (in production these are served by the Vercel serverless functions in /api/*.ts).
const devChatApi = (): PluginOption => ({
  name: "dev-chat-api",
  configureServer(server) {
    server.middlewares.use("/api/chat", async (req, res) => {
      res.setHeader("Content-Type", "application/json");
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.end(JSON.stringify({ error: "Method not allowed" }));
        return;
      }
      try {
        const body = await readJsonBody(req);
        const { handleChat, handleStreamChat } = await server.ssrLoadModule("/api/chat.ts");

        if (body?.stream && handleStreamChat) {
          await handleStreamChat(body, res);
        } else {
          res.setHeader("Content-Type", "application/json");
          const { status, payload } = await handleChat(body);
          res.statusCode = status;
          res.end(JSON.stringify(payload));
        }
      } catch (err) {
        console.error("Dev chat API middleware error:", err);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "Something went wrong. Please try again." }));
      }
    });

    server.middlewares.use("/api/contact", async (req, res) => {
      res.setHeader("Content-Type", "application/json");
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.end(JSON.stringify({ success: false, error: "Method not allowed" }));
        return;
      }
      try {
        const body = await readJsonBody(req);
        const { handleContact } = await server.ssrLoadModule("/api/contact.ts");
        const { status, payload } = await handleContact(body);
        res.statusCode = status;
        res.end(JSON.stringify(payload));
      } catch {
        console.error("Dev contact API middleware error.");
        res.statusCode = 500;
        res.end(JSON.stringify({ success: false, error: "Unable to deliver message at this moment. Please try again later." }));
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  Object.assign(process.env, env);

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), devChatApi(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("framer-motion")) {
                return "vendor-motion";
              }
              if (id.includes("react") || id.includes("react-dom") || id.includes("react-router-dom") || id.includes("react-helmet-async")) {
                return "vendor-react";
              }
              if (id.includes("lucide-react") || id.includes("@radix-ui")) {
                return "vendor-ui";
              }
            }
          },
        },
      },
      chunkSizeWarningLimit: 800,
    },
  };
});
