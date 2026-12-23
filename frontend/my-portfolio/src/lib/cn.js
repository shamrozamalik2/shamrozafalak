// Joins class names, skipping falsy values. A dependency-free stand-in for the `cn` helper the
// vendored UI components expect.
export const cn = (...classes) => classes.filter(Boolean).join(" ");
