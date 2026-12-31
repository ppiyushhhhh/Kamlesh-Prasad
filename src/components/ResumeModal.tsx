import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Download,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
} from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const RESUME_PAGES = [
  "/kamlesh-resume-page-1.png",
  "/kamlesh-resume-page-2.png",
];

type FitMode = "page" | "width";

const ResumeModal = ({ open, onOpenChange }: ResumeModalProps) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [fitMode, setFitMode] = useState<FitMode>("width");
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (open) {
      setPageIndex(0);
      setFitMode("width");
      setZoom(1);
    }
  }, [open]);

  const zoomIn = () => {
    setFitMode("width");
    setZoom((z) => Math.min(2, Number((z + 0.2).toFixed(2))));
  };

  const zoomOut = () => {
    setFitMode("width");
    setZoom((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[90dvh] w-[min(96vw,1080px)] max-w-none flex-col gap-0 overflow-hidden p-0 border-border bg-card rounded-xl [&>button]:hidden">
        {/* Header Toolbar */}
        <DialogHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border px-4 sm:px-5 py-3 flex-shrink-0 bg-background space-y-0">
          <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
            <div className="min-w-0">
              <DialogTitle className="text-sm sm:text-base font-display font-semibold text-foreground truncate">
                Executive Resume
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground truncate">
                Kamlesh Prasad · Chief Information Officer
              </DialogDescription>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="sm:hidden w-9 h-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
              aria-label="Close resume viewer"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Page Navigation */}
            <div className="inline-flex items-center border border-border rounded-md bg-section-alt">
              <button
                type="button"
                onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                disabled={pageIndex === 0}
                aria-label="Previous page"
                className="w-8 h-8 inline-flex items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40 rounded-l-md transition-colors"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="px-2 text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                {pageIndex + 1} / {RESUME_PAGES.length}
              </span>
              <button
                type="button"
                onClick={() => setPageIndex((p) => Math.min(RESUME_PAGES.length - 1, p + 1))}
                disabled={pageIndex === RESUME_PAGES.length - 1}
                aria-label="Next page"
                className="w-8 h-8 inline-flex items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40 rounded-r-md transition-colors"
              >
                <ChevronRight size={15} />
              </button>
            </div>

            {/* Fit & Zoom Controls */}
            <div className="inline-flex items-center border border-border rounded-md bg-section-alt">
              <button
                type="button"
                onClick={zoomOut}
                aria-label="Zoom out"
                title="Zoom out"
                className="w-8 h-8 inline-flex items-center justify-center text-foreground hover:bg-secondary rounded-l-md transition-colors"
              >
                <ZoomOut size={14} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFitMode("width");
                  setZoom(1);
                }}
                aria-label="Fit to width"
                title="Fit to width"
                className={`px-2 h-8 inline-flex items-center gap-1 text-xs transition-colors ${
                  fitMode === "width" && zoom === 1
                    ? "bg-card text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <MoveHorizontal size={13} />
                <span className="hidden md:inline">Width</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFitMode("page");
                  setZoom(1);
                }}
                aria-label="Fit to page"
                title="Fit to page"
                className={`px-2 h-8 inline-flex items-center gap-1 text-xs transition-colors ${
                  fitMode === "page"
                    ? "bg-card text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Maximize2 size={12} />
                <span className="hidden md:inline">Page</span>
              </button>
              <button
                type="button"
                onClick={zoomIn}
                aria-label="Zoom in"
                title="Zoom in"
                className="w-8 h-8 inline-flex items-center justify-center text-foreground hover:bg-secondary rounded-r-md transition-colors"
              >
                <ZoomIn size={14} />
              </button>
            </div>

            {/* External & Download */}
            <a
              href="/kamlesh-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open PDF in new tab"
              title="Open in new tab"
              className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-secondary transition-colors"
            >
              <ExternalLink size={14} />
            </a>

            <a
              href="/kamlesh-resume.pdf"
              download="Kamlesh-Prasad-Resume.pdf"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="hidden sm:inline-flex w-8 h-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Close resume viewer"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>
        </DialogHeader>

        {/* Document Viewport */}
        <div
          className="flex-1 min-h-0 overflow-auto overscroll-contain bg-secondary/40 p-3 sm:p-6 flex items-start justify-center"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div
            className={`bg-white border border-border shadow-sm rounded overflow-hidden ${
              fitMode === "page" ? "h-full flex items-center justify-center" : "mx-auto"
            }`}
            style={
              fitMode === "width"
                ? { width: `${Math.round(zoom * 100)}%`, maxWidth: zoom > 1 ? "none" : "900px" }
                : undefined
            }
          >
            <img
              src={RESUME_PAGES[pageIndex]}
              alt={`Kamlesh Prasad resume page ${pageIndex + 1} of ${RESUME_PAGES.length}`}
              loading="eager"
              decoding="async"
              className={
                fitMode === "page"
                  ? "max-h-[calc(90dvh-6.5rem)] w-auto max-w-full object-contain block"
                  : "w-full h-auto block"
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeModal;
