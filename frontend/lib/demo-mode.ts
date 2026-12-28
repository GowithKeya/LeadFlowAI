/* Build-time public flag; no secret or live connection is necessary for the portfolio demo. */
export const LEADFLOW_DEMO_MODE = process.env.NEXT_PUBLIC_LEADFLOW_DEMO === "1";
