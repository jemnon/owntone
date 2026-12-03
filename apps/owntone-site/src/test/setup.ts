import "@testing-library/jest-dom";

// jsdom does not implement scrolling; TanStack Router's scroll restoration calls it.
window.scrollTo = (() => {}) as typeof window.scrollTo;
