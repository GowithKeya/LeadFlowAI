"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import FlowFactory from "./FlowFactory";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarClock, Check, ChevronLeft, ChevronRight, CircleCheck, FileUp, GitBranch, Inbox, LayoutDashboard, Mail, MessageCircle, Search, Target, Users, X } from "lucide-react";
import { LEADFLOW_DEMO_MODE } from "../../lib/demo-mode";

const workflow = [
  { label: "Capture", title: "Start with the right list.", description: "Import a CSV or add leads to the workspace. Keep contact details, company context and source in one record.", icon: FileUp, sample: ["CSV import", "Company and contact", "Review prospect"], output: "Lead created", note: "Ready for qualification" },
  { label: "Qualify", title: "Know which leads matter.", description: "Review prospect relevance, available context and buying signals. Prioritize the leads that deserve attention.", icon: Target, sample: ["Company context", "Intent signals", "Qualification score"], output: "Qualified prospect", note: "Review before outreach" },
  { label: "Diagnose", title: "Find a useful reason to reach out.", description: "Identify potential website or business pain points to support a relevant, informed conversation.", icon: Search, sample: ["Website context", "Potential opportunity", "Review findings"], output: "Opportunity identified", note: "Confirm the evidence" },
  { label: "Outreach", title: "Make the first message relevant.", description: "Use context to draft personalized outreach. Review what is being said before sending it.", icon: Mail, sample: ["Contact context", "Draft outreach", "Review message"], output: "Draft prepared", note: "No message sent in demo" },
  { label: "Replies", title: "Turn replies into next steps.", description: "Organize incoming replies, surface budget and timing questions, and keep the conversation linked to the right lead.", icon: MessageCircle, sample: ["Incoming reply", "Intent and timing", "Suggested response"], output: "Reply reviewed", note: "Ready to follow up" },
  { label: "Follow-up", title: "Never lose track of the next move.", description: "Use lead history and follow-up tasks to keep the pipeline moving. Confirm appointments and mark outcomes when they happen.", icon: CalendarClock, sample: ["Conversation history", "Follow-up task", "Review outcome"], output: "Next action scheduled", note: "Keep the record current" },
] as const;

const capabilities = [
  { icon: Target, title: "Lead qualification", detail: "Surface relevant context and prioritize prospects before the first conversation." },
  { icon: Search, title: "Pain point detection", detail: "Identify potential website and business opportunities to inform an outreach draft." },
  { icon: Mail, title: "Personalized outreach", detail: "Draft relevant messages for review, with context carried from each lead." },
  { icon: MessageCircle, title: "Reply intelligence", detail: "Keep replies, timing, questions and suggested responses in the same record." },
  { icon: GitBranch, title: "Lead memory", detail: "Maintain a coherent history of prior conversations and pipeline changes." },
  { icon: CalendarClock, title: "Follow-up management", detail: "Track due tasks and next actions instead of losing prospects in a spreadsheet." },
] as const;

const roadmap = ["Voice agent", "WhatsApp integration", "LinkedIn outreach", "Predictive analytics", "Multi-agent workflows", "Revenue forecasting"];

function Brand() {
  return <Link className="lf-brand" href="/" aria-label="LeadFlow AI home"><img src="/logo.jpg" width={32} height={32} alt="" /><span>LeadFlow<span className="lf-brand-ai"> AI</span></span></Link>;
}

function WorkflowVisual({ step }: { step: number }) {
  const item = workflow[step];
  const Icon = item.icon;
  return <div className="lf-workflow-visual">
    <div className="lf-window-top"><span><i /> <i /> <i /></span><span>WORKFLOW EXAMPLE</span><span>0{step + 1} / 06</span></div>
    <div className="lf-flow-body">
      <div className="lf-flow-input"><span className="lf-flow-icon"><Icon size={23} /></span><div><small>WORKFLOW STAGE</small><strong>{item.label}</strong></div><span className="lf-sample-badge">Sample</span></div>
      <div className="lf-flow-connector" aria-hidden="true"><ArrowDown size={15} /></div>
      <div className="lf-flow-list">{item.sample.map((example, i) => <div key={example}><span>0{i + 1}</span>{example}<Check size={14} /></div>)}</div>
      <div className="lf-flow-connector" aria-hidden="true"><ArrowDown size={15} /></div>
      <div className="lf-flow-output"><CircleCheck size={22} /><div><strong>{item.output}</strong><small>{item.note}</small></div></div>
    </div>
  </div>;
}

function DashboardPreview() {
  const counts = [{ label: "New", count: 4, color: "new" }, { label: "Qualified", count: 3, color: "qualified" }, { label: "Engaged", count: 2, color: "engaged" }, { label: "Converted", count: 1, color: "converted" }];
  return <div className="lf-preview" aria-label="Illustrative example of the LeadFlow CRM workspace">
    <div className="lf-window-top"><span><i /> <i /> <i /></span><span>LEADFLOW / WORKSPACE</span><span>Sample data</span></div>
    <div className="lf-preview-content">
      <div className="lf-preview-sidebar"><div className="lf-preview-logo"><span>LF</span> <b>Workspace</b></div><div className="lf-preview-link active"><LayoutDashboard size={15} /> <span>Overview</span></div><div className="lf-preview-link"><Users size={15} /> <span>Leads</span></div><div className="lf-preview-link"><Inbox size={15} /> <span>Inbox</span></div><div className="lf-preview-link"><GitBranch size={15} /> <span>Pipeline</span></div></div>
      <div className="lf-preview-main"><div className="lf-preview-heading"><span>Workspace overview</span><small>Illustrative snapshot</small></div><div className="lf-preview-metrics">{[{ label: "Total leads", value: "10" }, { label: "Qualified", value: "3" }, { label: "Follow-ups", value: "2" }].map(m => <div key={m.label}><small>{m.label}</small><strong>{m.value}</strong></div>)}</div>
      <div className="lf-preview-graph"><div className="lf-preview-graph-head"><b>Pipeline distribution</b><span>10 leads</span></div><div className="lf-stacked-bar" aria-hidden="true">{counts.map(c => <span key={c.label} className={c.color} style={{ flex: c.count }} />)}</div><div className="lf-graph-legend">{counts.map(c => <div key={c.label}><i className={c.color} />{c.label}<b>{c.count}</b></div>)}</div></div>
      <div className="lf-preview-next"><div><b>Next action</b><small>Review prospect and prepare follow-up</small></div><CircleCheck size={22} /></div></div>
    </div>
  </div>;
}

export default function LandingPage() {
  const [step, setStep] = useState(0);
  const modalRef = useRef<HTMLDialogElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  // An original, lightweight interpretation of the React Bits Animated Content
  // pattern. No GSAP or external scripts; the content stays visible by default.
  useEffect(() => {
    const root = storyRef.current;
    if (!root || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const running = new Set<Animation>();
    const stop = () => {
      observer?.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    };
    const start = () => {
      stop();
      if (preference.matches) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || entry.target.getAttribute("data-lf-revealed") === "true") return;
          observer?.unobserve(entry.target);
          entry.target.setAttribute("data-lf-revealed", "true");
          const delay = Number(entry.target.getAttribute("data-lf-delay") || 0);
          const motion = entry.target.animate(
            [{ opacity: 0.76, transform: "translateY(15px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 460, delay: Math.min(Math.max(delay, 0), 120), easing: "cubic-bezier(.22,.8,.24,1)" }
          );
          running.add(motion);
          motion.onfinish = () => running.delete(motion);
        });
      }, { threshold: 0.12 });
      root.querySelectorAll("[data-lf-reveal]:not([data-lf-revealed])").forEach(element => observer?.observe(element));
    };
    const handlePreference = () => start();
    start();
    preference.addEventListener("change", handlePreference);
    return () => { stop(); preference.removeEventListener("change", handlePreference); };
  }, []);
  const openWalkthrough = () => { setStep(0); modalRef.current?.showModal(); };
  const closeWalkthrough = () => modalRef.current?.close();
  const current = workflow[step];

  return (
    <div className="lf-premium lf-clay-direction" id="demo" ref={storyRef}>
      <a className="lf-skip" href="#main-content">Skip to content</a>
      <header className="lf-header"><div className="lf-container lf-nav">
        <Brand />
        <nav aria-label="Main navigation"><a href="#features">Product</a><a href="#showcase">Workspace</a><a href="#roadmap">Roadmap</a><Link href="/pricing">Pricing</Link></nav>
        <Link href="/dashboard" className="lf-button lf-primary lf-nav-cta">Open workspace <ArrowUpRight size={16} /></Link>
      </div></header>
      <main id="main-content">
        <section className="lf-hero lf-container">
          <div className="lf-hero-copy">
            <p className="lf-eyebrow"><span /> AI-ASSISTED SALES OPERATIONS</p>
            <h1>Make every lead <em>part of the flow.</em></h1>
            <p className="lf-hero-description">Bring lead intake, qualification, conversations and follow-ups into one connected system. Move from scattered signals to a clear next action.</p>
            <div className="lf-actions"><Link href="/dashboard" className="lf-button lf-primary">Explore the workspace <ArrowUpRight size={18} /></Link><button className="lf-button lf-ghost" onClick={openWalkthrough}>See how it works <ArrowRight size={17} /></button></div>
            <p className="lf-hero-note"><CircleCheck size={15} />{LEADFLOW_DEMO_MODE ? "Interactive demo · Fictional prospects · No live messages" : "Qualification · Outreach · Follow-up"}</p>
          </div>
          <div className="lf-hero-art"><FlowFactory /></div>
        </section>
        <section className="lf-story-bridge" aria-label="The lead operations journey">
          <div className="lf-container lf-story-grid">
            <article data-lf-reveal><span>01 / THE FRICTION</span><h2>Scattered conversations.</h2><p>Spreadsheets, inboxes and reminders live in different places.</p></article>
            <article data-lf-reveal data-lf-delay="60"><span>02 / THE PROCESS</span><h2>One connected record.</h2><p>Qualification and replies carry context into each next action.</p></article>
            <article data-lf-reveal data-lf-delay="120"><span>03 / THE OUTCOME</span><h2>A clearer next move.</h2><p>See the lead’s stage, due tasks and conversation history in one workspace.</p></article>
          </div>
        </section>
        <section className="lf-workflow-section" id="showcase"><div className="lf-container">
          <div className="lf-section-heading" data-lf-reveal><div><p className="lf-eyebrow"><span /> 01 / THE WORKFLOW</p><h2>From first signal<br/>to next action.</h2></div><p>Explore each stage at your own pace. This is a guided example, not live prospect activity.</p></div>
          <div className="lf-tabs" role="group" aria-label="Workflow steps">{workflow.map((item, i) => <button key={item.label} type="button" aria-pressed={step === i} className={step === i ? "active" : ""} onClick={() => setStep(i)}><span>0{i + 1}</span>{item.label}</button>)}</div>
          <div className="lf-workflow-grid" data-lf-reveal><div className="lf-workflow-copy"><p className="lf-step-count">STEP 0{step + 1} / 06</p><h3>{current.title}</h3><p>{current.description}</p><div className="lf-step-buttons"><button type="button" aria-label="Previous step" disabled={step === 0} onClick={() => setStep(v => v - 1)}><ChevronLeft size={18} /></button><button type="button" aria-label="Next step" disabled={step === workflow.length - 1} onClick={() => setStep(v => v + 1)}><ChevronRight size={18} /></button></div></div><WorkflowVisual step={step} /></div>
        </div></section>
        <section className="lf-container lf-features-section" id="features"><div className="lf-section-heading" data-lf-reveal><div><p className="lf-eyebrow"><span /> 02 / PRODUCT</p><h2>Built around<br/>your next move.</h2></div><p>Six connected tools reduce the switching between lists, inboxes and task trackers.</p></div><div className="lf-features-grid">{capabilities.map((item, i) => <article className="lf-feature-card" key={item.title} data-lf-reveal data-lf-delay={(i % 3) * 60}><div><item.icon size={25} strokeWidth={1.8} /><span>0{i + 1}</span></div><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div><div className="lf-workspace-showcase" data-lf-reveal><div className="lf-workspace-showcase-copy"><p className="lf-eyebrow">THE RECORD IS THE RESULT</p><h3>Clarity, from the other side of the machine.</h3><p>Review lead counts, stages, conversion and scheduled follow-ups inside the real workspace. This snapshot is illustrative.</p><Link className="lf-button lf-primary" href="/dashboard">Explore dashboard <ArrowUpRight size={17}/></Link></div><DashboardPreview /></div></section>
        <section className="lf-roadmap" id="roadmap"><div className="lf-container"><div className="lf-section-heading" data-lf-reveal><div><p className="lf-eyebrow"><span /> 03 / PRODUCT DIRECTION</p><h2>What&apos;s next.</h2></div><p>These are proposed product directions, not capabilities available in the public demo.</p></div><div className="lf-roadmap-grid" data-lf-reveal>{roadmap.map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><small>Planned</small></div>)}</div></div></section>
        <section className="lf-bottom lf-container" data-lf-reveal><div><p className="lf-eyebrow"><span /> READY TO EXPLORE?</p><h2>See the pipeline<br/>in action.</h2></div><div><p>Open the interactive workspace and see the lead journey for yourself.</p><Link className="lf-button lf-primary" href="/dashboard">Open workspace <ArrowUpRight size={18} /></Link></div></section>
      </main>
      <footer className="lf-footer"><div className="lf-container"><Brand/><span>AI-assisted lead operations.</span><nav aria-label="Footer navigation"><a href="#features">Product</a><Link href="/pricing">Pricing</Link><a href="#roadmap">Roadmap</a></nav></div></footer>
      <dialog ref={modalRef} className="lf-dialog" aria-labelledby="lf-dialog-title" onClick={(e) => { if(e.target === e.currentTarget) closeWalkthrough(); }}>
        <div className="lf-dialog-inner"><div className="lf-dialog-top"><div><p className="lf-eyebrow">SAMPLE LEAD JOURNEY</p><h2 id="lf-dialog-title">Explore the workflow</h2></div><button type="button" aria-label="Close walkthrough" className="lf-icon-button" onClick={closeWalkthrough}><X size={22} /></button></div>
          <WorkflowVisual step={step} /><h3>{current.title}</h3><p>{current.description}</p><div className="lf-dialog-actions"><button type="button" className="lf-button lf-ghost" disabled={step === 0} onClick={() => setStep(v => v - 1)}><ChevronLeft size={18}/> Previous</button>{step === workflow.length - 1 ? <Link className="lf-button lf-primary" href="/dashboard">Open workspace <ArrowUpRight size={17}/></Link> : <button type="button" className="lf-button lf-primary" onClick={() => setStep(v => v + 1)}> Next <ArrowRight size={17}/></button>}</div>
        </div>
      </dialog>
    </div>
  );
}
