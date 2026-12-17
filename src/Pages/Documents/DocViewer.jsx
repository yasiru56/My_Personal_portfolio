import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const CLOSE_MS = 260; // matches the closing animation in documents.css

// Phones can't show a PDF inside a page, so they open it in their own viewer
const canShowInPage = () =>
  window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches;

/**
 * Opens documents in the in-page viewer. Use it on an <a href={file}> link:
 * the link still works on phones, with middle-click and without JavaScript.
 */
export function useDocViewer() {
  const [doc, setDoc] = useState(null);

  const openDoc = useCallback((event, nextDoc) => {
    if (!canShowInPage() || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setDoc(nextDoc);
  }, []);

  const viewer = doc ? <DocViewer doc={doc} onClose={() => setDoc(null)} /> : null;
  return { openDoc, viewer };
}

function DocViewer({ doc, onClose }) {
  const [isClosing, setIsClosing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const closeButtonRef = useRef(null);

  const close = useCallback(() => setIsClosing(true), []);

  useEffect(() => {
    if (!isClosing) return undefined;
    const timer = setTimeout(onClose, CLOSE_MS);
    return () => clearTimeout(timer);
  }, [isClosing, onClose]);

  // Lock the page scroll, close on Escape, and give focus back when done
  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [close]);

  const fileName = doc.file.split("/").pop();

  return createPortal(
    <div
      className={`doc-viewer ${isClosing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-viewer-title"
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="doc-viewer__panel">
        <header className="doc-viewer__bar">
          <span className="doc-viewer__badge" aria-hidden="true">PDF</span>
          <div className="doc-viewer__heading">
            <h3 id="doc-viewer-title">{doc.title}</h3>
            {doc.meta && <p>{doc.meta}</p>}
          </div>
          <div className="doc-viewer__actions">
            <a href={doc.file} target="_blank" rel="noopener noreferrer" className="doc-viewer__btn" title="Open in a new tab">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 3h7v7" />
                <path d="M10 14 21 3" />
                <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
              </svg>
              <span>New tab</span>
            </a>
            <a href={doc.file} download={fileName} className="doc-viewer__btn doc-viewer__btn--primary">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
              <span>Download</span>
            </a>
            <button ref={closeButtonRef} type="button" className="doc-viewer__close" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </header>

        <div className="doc-viewer__body">
          {!isLoaded && (
            <div className="doc-viewer__loading" aria-hidden="true">
              <span className="doc-viewer__spinner" />
              Opening document…
            </div>
          )}
          <iframe
            src={`${doc.file}#view=FitH`}
            title={doc.title}
            className={isLoaded ? "is-loaded" : ""}
            onLoad={() => setIsLoaded(true)}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
