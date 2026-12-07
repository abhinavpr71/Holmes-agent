import { previewData } from "../../data/previewData.js";
import Sidebar from "./Sidebar.jsx";
import InvestigationPanel from "./InvestigationPanel.jsx";
import SourcesPanel from "./SourcesPanel.jsx";

export default function Workspace() {
  const { workspaceLabel, sidebar, main, sourcesPanel } = previewData;

  return (
    <div
      className="workspace"
      role="group"
      aria-label={workspaceLabel}
    >
      <Sidebar {...sidebar} />
      <InvestigationPanel {...main} />
      <SourcesPanel {...sourcesPanel} />
    </div>
  );
}
