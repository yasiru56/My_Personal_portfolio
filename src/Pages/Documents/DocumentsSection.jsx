import { useEffect, useRef } from "react";
import data from "../../data/index.json";
import { useDocViewer } from "./DocViewer";
import "./documents.css";

/** Project write-ups and reports. Add a document in data/index.json → "documents". */
export default function DocumentsSection() {
  const { openDoc, viewer } = useDocViewer();
  const gridRef = useRef(null);
  const documents = data.documents ?? [];

  // Cards rise in one after another when the section scrolls into view
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".doc-card") ?? [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  if (documents.length === 0) return null;

  return (
    <section className="docs--section" id="Documents">
      <div className="docs--header">
        <p className="sub--title">Project Write-ups</p>
        <h2 className="section--heading">Documents</h2>
        <p className="docs--intro">
          Guides and reports about the projects I built. Open one to read it here, or download the PDF.
        </p>
      </div>

      <div ref={gridRef} className="docs--grid">
        {documents.map((doc, index) => {
          const meta = `PDF · ${doc.pages} pages${doc.date ? ` · ${doc.date}` : ""}`;
          const open = (event) => openDoc(event, { title: doc.title, file: doc.file, meta });

          return (
            <article key={doc.id} className="doc-card" style={{ "--delay": `${index * 0.15}s` }}>
              <a href={doc.file} target="_blank" rel="noopener noreferrer" className="doc-card__cover" onClick={open} aria-label={`Read ${doc.title}`}>
                <span className="doc-card__sheet doc-card__sheet--back" aria-hidden="true" />
                <span className="doc-card__sheet doc-card__sheet--mid" aria-hidden="true" />
                <span className="doc-card__page">
                  {doc.cover ? <img src={doc.cover} alt="" loading="lazy" decoding="async" /> : <span className="doc-card__page-title">{doc.title}</span>}
                  <span className="doc-card__badge">PDF</span>
                </span>
              </a>

              <div className="doc-card__content">
                {doc.project && <p className="doc-card__project">{doc.project}</p>}
                <h3 className="doc-card__title">{doc.title}</h3>
                <p className="doc-card__meta">{meta}</p>
                <p className="doc-card__description">{doc.description}</p>

                {doc.tags?.length > 0 && (
                  <div className="portfolio--tech-stack">
                    {doc.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                )}

                <div className="doc-card__actions">
                  <a href={doc.file} target="_blank" rel="noopener noreferrer" className="doc-card__btn doc-card__btn--primary" onClick={open}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Read document
                  </a>
                  <a href={doc.file} download className="doc-card__btn">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M12 15V3" />
                    </svg>
                    Download
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {viewer}
    </section>
  );
}
