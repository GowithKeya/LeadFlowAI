import "./landing.css";
import "./premium.css";
import { LEADFLOW_DEMO_MODE } from "../../lib/demo-mode";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`marketing-root${LEADFLOW_DEMO_MODE ? " demo-mode" : ""}`}>{LEADFLOW_DEMO_MODE && <div className="public-demo-banner" role="note">PORTFOLIO DEMO — sample workflows only; no live outreach, integrations or purchases.</div>}{children}</div>;
}
