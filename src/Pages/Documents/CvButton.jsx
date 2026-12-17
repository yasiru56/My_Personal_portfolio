import data from "../../data/index.json";
import { useDocViewer } from "./DocViewer";
import "./documents.css";

/**
 * Floating CV tab on the left edge. It pops in after the intro, then stays
 * quietly animated so it never pulls attention from the portrait.
 */
export default function CvButton() {
  const { openDoc, viewer } = useDocViewer();
  const file = data.cv?.downloadUrl;
  if (!file) return null;

  const meta = `PDF · ${data.cv.pages} pages`;

  return (
    <>
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        className="cv-tab"
        aria-label="View my CV"
        onClick={(event) => openDoc(event, { title: "Yasiru Induwara · CV", file, meta })}
      >
        <span className="cv-tab__pulse" aria-hidden="true" />
        <span className="cv-tab__body">
          <svg className="cv-tab__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h8" />
            <path d="M8 17h5" />
          </svg>
          <span className="cv-tab__label">My CV</span>
        </span>
        <span className="cv-tab__card" aria-hidden="true">
          <strong>View my résumé</strong>
          <span>{meta}</span>
        </span>
      </a>
      {viewer}
    </>
  );
}
