import { sampleInvestigation } from "../data/sampleInvestigation.js";

export const STEP_DURATION_MS = 850;

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Run the sample investigation for a question.
 *
 * `onProgress` receives:
 *   { status: "in_progress", index, total, stepId, label }
 * and once at the end:
 *   { status: "complete", index: total - 1, total, stepId: null, label }
 *
 * The real API contract does not exist yet. When `VITE_API_URL` is set we fall
 * back to this mock instead of guessing an endpoint.
 */
export async function runInvestigation(question, onProgress) {
  const apiUrl = import.meta.env.VITE_API_URL;

  if (apiUrl) {
    /*
     * TODO(backend): call the real investigation endpoint here once its path,
     * request body and response shape are defined. Do not guess them. Keep
     * `runInvestigation(question, onProgress)` as the public API and emit the
     * same progress objects described above. Until then, use sample data.
     */
    console.warn(
      `[holmes] VITE_API_URL is set, but the investigation API is not wired up yet. Running the sample investigation for "${question}".`,
    );
  }

  const steps = sampleInvestigation.steps;
  const total = steps.length;

  if (prefersReducedMotion()) {
    onProgress?.({
      status: "complete",
      index: total - 1,
      total,
      stepId: null,
      label: "Investigation complete",
    });
    return sampleInvestigation;
  }

  for (let index = 0; index < total; index += 1) {
    const step = steps[index];
    onProgress?.({
      status: "in_progress",
      index,
      total,
      stepId: step.id,
      label: step.label,
    });
    // eslint-disable-next-line no-await-in-loop
    await wait(STEP_DURATION_MS);
  }

  onProgress?.({
    status: "complete",
    index: total - 1,
    total,
    stepId: null,
    label: "Investigation complete",
  });

  return sampleInvestigation;
}
