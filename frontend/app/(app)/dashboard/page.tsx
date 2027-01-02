"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarClock, CircleCheck, GitBranch, Inbox, Layers, Users, Plus } from "lucide-react";
import { useLeads } from "@/lib/lead-context";
import { LEADFLOW_DEMO_MODE } from "@/lib/demo-mode";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const { leads, activities, followups, loading } = useLeads();
  useEffect(() => setMounted(true), []);

  if (!mounted || loading) return <div role="status" className="lf-dash-loading"><span/>Loading workspace…</div>;

  const total = leads.length;
  const count = (stages: string[]) => leads.filter(lead => stages.includes(lead.stage)).length;
  const converted = count(["converted"]);
  const hot = leads.filter(lead => lead.status === "HOT" && lead.stage !== "converted").length;
  const pending = followups.filter(item => item.status === "pending");
  const groups = [
    { label: "New leads", value: count(["new"]), color: "#b5c8df" },
    { label: "Qualified", value: count(["qualified"]), color: "#829fbd" },
    { label: "Engaged", value: count(["outreach_sent", "customer_replied", "followup_scheduled", "proposal_sent", "meeting_booked"]), color: "#4d74a2" },
    { label: "Converted", value: converted, color: "#2e507c" },
  ];
  const accounted = groups.reduce((sum, group) => sum + group.value, 0);
  if (accounted < total) groups.push({ label:"Other stages",value:total-accounted,color:"#bfc5cd" });
  const sources = Object.entries(leads.reduce<Record<string,number>>((result,lead) => {
    const source = lead.source || "Other";
    result[source] = (result[source] || 0) + 1;
    return result;
  }, {})).sort((a,b) => b[1]-a[1]);

  const metrics = [
    { icon: Users, label:"Total leads", value:total, detail:"All prospect records", href:"/leads" },
    { icon: CircleCheck, label:"Hot leads", value:hot, detail:"Unconverted high-priority records", href:"/leads" },
    { icon: CalendarClock, label:"Follow-ups due", value:pending.length, detail:"Pending follow-up tasks", href:"/conversations" },
    { icon: GitBranch, label:"Conversion rate", value:total ? (converted/total*100).toFixed(1)+"%" : "0%", detail:converted+" converted records", href:"/pipeline" },
  ];

  return <div className="lf-dashboard">
    <div className="lf-dash-heading"><div><span className="lf-dash-kicker"><span/> WORKSPACE / OVERVIEW</span><h1>Pipeline overview</h1><p>See the state of your leads and keep the next action in view.</p></div><Link className="lf-dash-button" href="/leads"><Plus size={17}/> Manage leads</Link></div>
    <div className="lf-dash-metrics">{metrics.map(item => <Link key={item.label} href={item.href} className="lf-dash-card lf-dash-metric"><div><span>{item.label}</span><item.icon size={19}/></div><strong>{item.value}</strong><small>{item.detail}</small></Link>)}</div>
    <section className="lf-dash-card lf-pipeline-summary" aria-labelledby="pipeline-title"><div className="lf-dash-section-title"><div><span className="lf-dash-kicker">DISTRIBUTION</span><h2 id="pipeline-title">Lead pipeline</h2></div><Link href="/pipeline" className="lf-dash-textlink">Open pipeline <ArrowUpRight size={15}/></Link></div>{total ? <div className="lf-dash-segments" aria-hidden="true">{groups.filter(group=>group.value>0).map(group=><span key={group.label} style={{flex:group.value,background:group.color}}/>)}</div> : <div className="lf-dash-empty-segment"/>}<div className="lf-dash-stage-grid">{groups.map(group => <div key={group.label}><span className="lf-dash-dot" style={{background:group.color}}/><div><span>{group.label}</span><strong>{group.value}</strong></div></div>)}</div>{total===0 && <p className="lf-dash-note">No leads yet. Add a prospect or load the fictional sample records to explore the pipeline.</p>}</section>
    <div className="lf-dash-detail-grid">
      <section className="lf-dash-card lf-activity"><div className="lf-dash-section-title"><div><span className="lf-dash-kicker">LOG</span><h2>Recent activity</h2></div><Layers size={20}/></div>
      {activities.length===0 ? <div className="lf-dash-empty"><Inbox size={25}/><b>No activity yet</b><p>Activities appear when a prospect moves through the workflow.</p><Link href="/leads" className="lf-dash-textlink">View leads <ArrowRight size={14}/></Link></div> : <ul className="lf-dash-activity-list">{(showAll ? activities : activities.slice(0,5)).map(activity => <li key={activity.id}><span><CircleCheck size={16}/></span><div><p>{activity.note}</p><time dateTime={activity.created_at}>{activity.created_at ? new Date(activity.created_at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) : "Time not recorded"}</time></div></li>)}</ul>}
      {activities.length>5&&<button className="lf-dash-textlink" onClick={()=>setShowAll(!showAll)} aria-expanded={showAll}>{showAll?"Show recent activity":"View all activity"}<ArrowRight size={14}/></button>}</section>
      <section className="lf-dash-card lf-channels"><div className="lf-dash-section-title"><div><span className="lf-dash-kicker">SOURCES</span><h2>Lead channels</h2></div><Users size={20}/></div>{sources.length ? <ul className="lf-dash-source-list">{sources.map(([name,value]) => <li key={name}><div><span>{name}</span><b>{value}</b></div><div className="lf-dash-source-track"><span style={{width:total?value/total*100+"%":"0%"}}/></div></li>)}</ul>:<div className="lf-dash-empty"><Users size={25}/><b>No channel data</b><p>Source distribution will appear when you add leads.</p></div>}<Link href="/leads" className="lf-dash-textlink">Review leads <ArrowRight size={14}/></Link></section>
      <section className="lf-dash-card lf-next-action"><div className="lf-dash-section-title"><div><span className="lf-dash-kicker">ACTION QUEUE</span><h2>Next steps</h2></div><CalendarClock size={20}/></div><p className="lf-dash-action-intro">{pending.length ? `${pending.length} follow-up task${pending.length===1?" is":"s are"} pending.` : "No follow-up tasks pending."}</p><ul className="lf-dash-task-list">{pending.slice(0,3).map(task=><li key={task.id}><span className="lf-dash-dot"/><div><b>{task.reason}</b><small>{task.channel} · {task.due_at ? new Date(task.due_at).toLocaleDateString() : "No due date"}</small></div></li>)}</ul><div className="lf-dash-insight"><b>Illustrative insight</b><p>{total ? "Checkout latency is one example of a potential pain point; verify each prospect’s actual circumstances." : "Add a lead or run the sample workflow to explore example recommendations."}</p></div><Link href="/conversations" className="lf-dash-textlink">Open conversations<ArrowRight size={14}/></Link></section>
    </div>
    {LEADFLOW_DEMO_MODE && <p className="lf-dash-note">Public demo: totals reflect fictional or session-only records. No live outreach is sent.</p>}
  </div>;
}
