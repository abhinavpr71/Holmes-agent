const STEP_COUNT = 4;
const STEP_DURATION_MS = 1100;

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function investigate(question, onStep) {
  const apiUrl = import.meta.env.VITE_API_URL;

  if (apiUrl) {
    /*
     * TODO(backend): Wire up the real investigation request here.
     *
     * The endpoint path, request body and response shape are intentionally not
     * defined yet. Do not guess them. Replace this block and the mock below once
     * the backend contract exists; keep `investigate(question, onStep)` as the
     * public API and call `onStep(n)` as each of the four steps starts.
     */
    console.warn(
      "[holmes] VITE_API_URL is set, but the real investigation API is not wired up yet. Using the sample response.",
    );
  }

  const startedAt = performance.now();

  for (let step = 1; step <= STEP_COUNT; step += 1) {
    onStep?.(step);
    // eslint-disable-next-line no-await-in-loop
    await wait(STEP_DURATION_MS);
  }

  const ms = performance.now() - startedAt;

  return {
    answer: `This is a sample response from the design mockup. When the backend is connected, Holmes will investigate “${question}” across Bittensor sources and show the evidence, relationships and report here.`,
    ms,
  };
}
