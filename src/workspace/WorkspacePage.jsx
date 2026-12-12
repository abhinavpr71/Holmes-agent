import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "@xyflow/react/dist/style.css";
import "./workspace.css";
import { sampleInvestigation } from "../data/sampleInvestigation.js";
import { buildGraph } from "../lib/graph.js";
import { runInvestigation } from "../lib/mockRun.js";
import BottomBar from "./BottomBar.jsx";
import EvidenceList from "./EvidenceList.jsx";
import Inspector from "./Inspector.jsx";
import InvestigationGraph from "./InvestigationGraph.jsx";
import QuestionEmptyState from "./QuestionEmptyState.jsx";
import Sidebar from "./Sidebar.jsx";
import Toolbar from "./Toolbar.jsx";

const CASE_LABEL = sampleInvestigation.id
  .replace(/[^a-z0-9]+/gi, " ")
  .trim()
  .toUpperCase();

export default function WorkspacePage() {
  const [question, setQuestion] = useState(sampleInvestigation.question);
  const [status, setStatus] = useState("ready");
  const [stepIndex, setStepIndex] = useState(-1);
  const [stepLabel, setStepLabel] = useState("Waiting to begin");
  const [tab, setTab] = useState("graph");
  const [selection, setSelection] = useState(null);
  const [toast, setToast] = useState(false);
  const [fitSignal, setFitSignal] = useState(0);

  const runToken = useRef(0);
  const toastTimer = useRef(null);

  const investigation = useMemo(
    () => ({ ...sampleInvestigation, question }),
    [question],
  );

  const graph = useMemo(() => buildGraph(investigation), [investigation]);

  const visibleNodes = useMemo(
    () =>
      graph.nodes.filter(
        (node) => node.data.revealStep <= stepIndex,
      ),
    [graph.nodes, stepIndex],
  );

  const visibleEdges = useMemo(
    () =>
      graph.edges.filter(
        (edge) => edge.data.revealStep <= stepIndex,
      ),
    [graph.edges, stepIndex],
  );

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(
    () => () => {
      runToken.current += 1;
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const startInvestigation = useCallback((rawQuestion) => {
    const nextQuestion =
      (rawQuestion ?? "").trim() || sampleInvestigation.question;
    runToken.current += 1;
    const token = runToken.current;

    window.clearTimeout(toastTimer.current);
    setQuestion(nextQuestion);
    setStatus("in_progress");
    setStepIndex(0);
    setStepLabel(sampleInvestigation.steps[0].label);
    setSelection(null);
    setTab("graph");
    setToast(false);

    runInvestigation(nextQuestion, (progress) => {
      if (runToken.current !== token) return;

      if (progress.status === "complete") {
        setStatus("complete");
        setStepIndex(progress.total - 1);
        setStepLabel("Investigation complete");
        setToast(true);
        window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setToast(false), 2400);
        return;
      }

      setStatus("in_progress");
      setStepIndex(progress.index);
      setStepLabel(progress.label);
    }).catch((error) => {
      if (runToken.current !== token) return;
      console.error(error);
      setStatus("ready");
      setStepIndex(-1);
      setStepLabel("Waiting to begin");
    });
  }, []);

  const resetWorkspace = useCallback(() => {
    runToken.current += 1;
    window.clearTimeout(toastTimer.current);
    setQuestion(sampleInvestigation.question);
    setStatus("ready");
    setStepIndex(-1);
    setStepLabel("Waiting to begin");
    setTab("graph");
    setSelection(null);
    setToast(false);
  }, []);

  const fitGraph = useCallback(() => {
    setTab("graph");
    setFitSignal((value) => value + 1);
  }, []);

  const selectItem = useCallback((next) => setSelection(next), []);

  const statusLabel =
    status === "in_progress"
      ? "IN PROGRESS"
      : status === "complete"
        ? "COMPLETE"
        : "READY";

  const hasGraph = status !== "ready";

  return (
    <div className="iw-app">
      <Sidebar
        question={question}
        status={status}
        onNewInvestigation={resetWorkspace}
      />

      <main className="iw-main">
        <header className="iw-header">
          <div className="iw-header__copy">
            <span className="iw-crumb">
              INVESTIGATIONS / {CASE_LABEL}
            </span>
            <h1 className="iw-title">{question}</h1>
          </div>
          <span className="iw-status">
            <span className="iw-status__dot" aria-hidden="true" />
            {statusLabel}
          </span>
        </header>

        <Toolbar tab={tab} onTabChange={setTab} />

        <section
          className="iw-content"
          id="iw-view-panel"
          role="tabpanel"
          aria-labelledby={
            tab === "graph" ? "iw-tab-graph" : "iw-tab-evidence"
          }
        >
          <div className="iw-panel iw-canvas-panel">
            {status === "ready" && tab === "graph" ? (
              <QuestionEmptyState
                sampleQuestion={sampleInvestigation.question}
                onSubmit={startInvestigation}
              />
            ) : null}

            {status === "ready" && tab === "evidence" ? (
              <div className="iw-empty">
                <div className="iw-empty__card">
                  <h2>The evidence list is empty.</h2>
                  <p>
                    Run the investigation to collect sources, claims and open
                    questions.
                  </p>
                  <button
                    type="button"
                    className="iw-link"
                    onClick={() => setTab("graph")}
                  >
                    Back to the graph
                  </button>
                </div>
              </div>
            ) : null}

            {hasGraph ? (
              <>
                {tab === "graph" ? (
                  <div className="iw-canvas-head">
                    <span
                      className={`iw-live-dot${
                        status === "in_progress" ? " is-on" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {status === "in_progress"
                        ? "LIVE INVESTIGATION MAP"
                        : "INVESTIGATION MAP"}
                    </span>
                  </div>
                ) : null}

                {tab === "graph" ? (
                  <InvestigationGraph
                    nodes={visibleNodes}
                    edges={visibleEdges}
                    selection={selection}
                    onSelect={selectItem}
                    autoFit={status === "in_progress"}
                    revealStep={stepIndex}
                    fitSignal={fitSignal}
                  />
                ) : (
                  <EvidenceList
                    investigation={investigation}
                    selection={selection}
                    onSelect={selectItem}
                  />
                )}

                <div
                  className={`iw-toast${toast ? " is-visible" : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  {toast ? "Investigation complete" : ""}
                </div>
              </>
            ) : null}
          </div>

          <Inspector
            investigation={investigation}
            selection={selection}
            nodes={graph.nodes}
            edges={graph.edges}
          />
        </section>

        <BottomBar
          stepIndex={stepIndex}
          total={sampleInvestigation.steps.length}
          label={stepLabel}
          status={status}
          canFit={hasGraph}
          onReset={resetWorkspace}
          onFit={fitGraph}
        />
      </main>
    </div>
  );
}
