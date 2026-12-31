import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page Not Found | Kamlesh Prasad</title>
        <meta name="description" content="The requested page could not be found." />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground px-4 sm:px-6 py-16">
        <div className="rounded-xl border border-border bg-card p-8 sm:p-10 text-center max-w-md w-full shadow-sm">
          <p className="text-sm font-medium text-accent mb-2">404</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3">
            Page Not Found
          </h1>
          <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
            The page you are looking for is unavailable or has moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft size={16} strokeWidth={1.75} />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
