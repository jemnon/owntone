import "@testing-library/jest-dom";

// jsdom does not implement scrolling; TanStack Router's scroll restoration calls it.
// Guarded because Worker tests run in the node environment, which has no window.
if (typeof window !== "undefined") {
  window.scrollTo = (() => {}) as typeof window.scrollTo;
}
