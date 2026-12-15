/// <reference types="vite/client" />

// vite/client's wildcard is case-sensitive ("*.png"), and the portrait is
// saved as .PNG on disk, so add an explicit declaration for uppercase.
declare module "*.PNG" {
  const src: string;
  export default src;
}
