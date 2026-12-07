import { previewData } from "../../data/previewData.js";
import Workspace from "./Workspace.jsx";

export default function ProductPreview() {
  const { header, note } = previewData;

  return (
    <section className="preview" id="preview" aria-labelledby="preview-title">
      <div className="container">
        <div className="preview__head">
          <h2 className="preview__title" id="preview-title">
            {header.title}
          </h2>
          <p className="preview__intro">{header.description}</p>
        </div>

        <Workspace />

        <div className="preview__note">
          <span className="preview__pill">{note.pill}</span>
          <span className="preview__note-text mono">{note.text}</span>
        </div>
      </div>
    </section>
  );
}
