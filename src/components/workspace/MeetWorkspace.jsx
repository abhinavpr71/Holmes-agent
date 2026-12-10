import { useRef } from "react";
import { workspaceSample } from "../../data/workspaceSample.js";
import { useReplay } from "./useReplay.js";
import WindowChrome from "./WindowChrome.jsx";
import InvestigationList from "./InvestigationList.jsx";
import Conversation from "./Conversation.jsx";
import FindingsPanel from "./FindingsPanel.jsx";
import "../../styles/workspace.css";

export default function MeetWorkspace() {
  const windowRef = useRef(null);
  const { shown, replay } = useReplay(windowRef);
  const { heading, intro, windowLabel, chrome, list, conversation, graph, panel, notice } =
    workspaceSample;

  return (
    <section
      className="ws"
      id="product"
      aria-labelledby="workspace-title"
    >
      <div className="ws__container">
        <div className="ws__head">
          <h2 className="ws__title" id="workspace-title">
            {heading}
          </h2>
          <p className="ws__intro">{intro}</p>
        </div>

        <WindowChrome
          title={chrome.title}
          replayText={chrome.replay}
          replayLabel={chrome.replayLabel}
          label={windowLabel}
          onReplay={replay}
          ref={windowRef}
        >
          <InvestigationList data={list} />
          <Conversation data={conversation} graph={graph} shown={shown} />
          <FindingsPanel data={panel} shown={shown} />
        </WindowChrome>

        <div className="ws__note">
          <span className="ws__note-pill">{notice.pill}</span>
          <span className="ws__note-text">{notice.text}</span>
        </div>
      </div>
    </section>
  );
}
