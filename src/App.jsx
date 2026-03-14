import { useState, useCallback, useEffect, useRef } from "react";
import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// MEETINGMIND 🧠 — AI Meeting Transcription & Notes Agent
// POC #5 for Shivani Chaudhary PM Portfolio
// Built by Shivani Chaudhary · v1.0
// ─────────────────────────────────────────────────────────────────────────────
//
// PSYCHOLOGICAL COLOR SYSTEM — Light Theme
//
// INDIGO/VIOLET → AI intelligence, trust, structured thinking  (Analysis, AI badges)
// TEAL/EMERALD  → action, done, positive outcomes              (Action Items, Decisions)
// AMBER/ORANGE  → caution, watch, follow up needed             (Risks, Follow-ups)
// ROSE/RED      → urgent, blocker, critical                    (Blockers, Critical items)
// SLATE/NAVY    → authority, structure, chrome                 (Nav, Headers)
// WARM WHITE    → clarity, open, human                        (Page background)
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// CONFIG — all configurable, no hardcoded values
// ─────────────────────────────────────────────────────────────────────────────
const CONFIG = {
  appName:        "MeetingMind",
  appTagline:     "AI Meeting Intelligence Agent",
  version:        "1.0.0",
  model:          "claude-sonnet-4-20250514",
  maxTokens:      4000,
  apiEndpoint:    "https://api.anthropic.com/v1/messages",
  exportFilename: "meeting_notes.csv",
  maxInputChars:  8000,
  timeSaved:      "Saves ~2 hours of manual note-taking per meeting",
  builtBy:        "Shivani Chaudhary",
};

// ─────────────────────────────────────────────────────────────────────────────
// API KEY — replace below, never commit real key
// ─────────────────────────────────────────────────────────────────────────────
const CLAUDE_KEY = import.meta.env.VITE_CLAUDE_API_KEY;

// ─────────────────────────────────────────────────────────────────────────────
// COLOR TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  page:           "#FAFBFC",
  card:           "#FFFFFF",
  nav:            "#0F172A",
  border:         "#E2E8F2",
  borderMid:      "#CBD5E1",
  text:           "#0F172A",
  textSub:        "#475569",
  textMuted:      "#94A3B8",
  indigo:         "#4F46E5",
  indigoDark:     "#3730A3",
  indigoBg:       "#EEF2FF",
  indigoBorder:   "#C7D2FE",
  violet:         "#7C3AED",
  violetBg:       "#F5F3FF",
  violetBorder:   "#DDD6FE",
  teal:           "#0D9488",
  tealBg:         "#F0FDFA",
  tealBorder:     "#99F6E4",
  emerald:        "#059669",
  emeraldBg:      "#ECFDF5",
  emeraldBorder:  "#A7F3D0",
  amber:          "#D97706",
  amberBg:        "#FFFBEB",
  amberBorder:    "#FDE68A",
  rose:           "#E11D48",
  roseBg:         "#FFF1F2",
  roseBorder:     "#FECDD3",
  sky:            "#0EA5E9",
  skyBg:          "#F0F9FF",
  skyBorder:      "#BAE6FD",
  orange:         "#EA580C",
  orangeBg:       "#FFF7ED",
  orangeBorder:   "#FED7AA",
};

// ─────────────────────────────────────────────────────────────────────────────
// EXAMPLE MEETING TRANSCRIPTS — realistic, industry-relevant
// ─────────────────────────────────────────────────────────────────────────────
const EXAMPLES = [
  {
    label: "🏃 Sprint Planning",
    meetingType: "Sprint Planning",
    value: `Sarah (PM): Alright team, let's kick off Sprint 14 planning. We have two weeks starting Monday.

James (Eng Lead): Before we start, I want to flag that the authentication service refactor from last sprint is still 60% done. We need to carry that over.

Sarah: Noted. That's a blocker for the SSO feature. Let's prioritise completing that in Sprint 14. James, can your team commit to finishing it by Wednesday?

James: Yes, I can assign two engineers to it. Should be done by EOD Wednesday.

Sarah: Great. Now for new items — the top priority from the roadmap is the bulk export feature. Marketing needs it for the Q3 customer report. Lisa, what's the scope?

Lisa (Designer): I've already done the wireframes. It's a straightforward CSV export from the analytics dashboard. Should be 3 story points.

James: Agreed on the estimate. We can pick that up once auth is done.

Priya (QA): I'll need at least 2 days for testing the bulk export. Can we plan to have it dev-complete by Thursday of week 2?

Sarah: Let's target that. Also — the customer feedback showed 40% of users are frustrated with the onboarding flow. I'd like us to tackle the first two steps of onboarding this sprint if capacity allows.

James: We're at about 70% capacity after the carry-overs. We could do one onboarding improvement, not two.

Sarah: Fair. Let's pick the highest impact one — the empty state on the dashboard. Lisa, can you share the new empty state design today?

Lisa: Will send by 3pm.

Sarah: Perfect. So sprint goals: complete auth refactor, ship bulk export, improve dashboard empty state. Any blockers I should know about?

James: We're still waiting on the staging environment credentials from DevOps. I raised a ticket 3 days ago and no response.

Sarah: I'll chase that up today and get it resolved before EOD. Anything else?

Priya: Just a reminder that I'm out Thursday and Friday of week 2. I'll frontload my testing.

Sarah: Noted. Let's make sure Priya gets the builds early. Alright, let's get it done. Sprint 14, go.`,
  },
  {
    label: "📊 Product Review",
    meetingType: "Product Review",
    value: `David (CPO): Welcome to the Q2 product review. Let's go through metrics first, then roadmap alignment.

Anna (PM): Our key metric — activation rate — hit 34% this quarter, up from 28% in Q1. The onboarding checklist we shipped in April is clearly working.

David: That's a strong signal. What drove it specifically?

Anna: The data shows users who complete the first three onboarding steps have a 72% chance of becoming active users. We focused on reducing friction at step 2 — the team integration setup — and drop-off there fell from 65% to 41%.

David: Good work. What about retention?

Anna: 30-day retention is at 58%, slightly below our 62% target. The main reason from user interviews is that power features are hard to discover. Users don't know about the advanced filtering and bulk actions.

Marcus (Eng): We could surface those in a feature spotlight tooltip. Two-day build.

David: Let's add that to the backlog. What's the roadmap for Q3?

Anna: Three main bets. First, mobile app — our NPS research shows 38% of users want mobile access and it's the top requested feature for 6 consecutive months. Second, SSO for enterprise — we have 12 enterprise deals stalled in sales pipeline waiting for SSO. Third, an AI-powered search that understands natural language queries.

David: I want to challenge the AI search priority. It's a significant engineering investment. What's the revenue impact?

Anna: Conservative model shows 15% uplift in enterprise plan upgrades. But SSO has a clearer and faster revenue path — those 12 deals represent $240K ARR.

David: Then SSO should be Q3 priority one. Mobile is a longer bet but strategically important. What's the engineering estimate for SSO?

Marcus: 6-8 weeks with one senior engineer dedicated.

David: Approved. Let's move SSO to the top of Q3. Anna, can you rewrite the roadmap by Friday?

Anna: Yes, will have it ready Friday EOD.

David: One more thing — the design system. We have three different button styles across the product. It looks inconsistent and users notice. Can we allocate a week to clean that up?

Marcus: Yes, we've actually already scoped it. 5 days, one frontend engineer.

David: Good. Add it as a Q3 dependency before the mobile work starts. Great session everyone.`,
  },
  {
    label: "🤝 Stakeholder Meeting",
    meetingType: "Stakeholder / Exec Meeting",
    value: `CEO Robert: Thanks for joining. I want to understand where we are on the enterprise roadmap and what's blocking us.

VP Sales Tom: The honest answer is SSO. I have 14 deals in late-stage pipeline and 9 of them are blocked on SSO. We're losing deals to competitors who have it. This is costing us roughly $300K ARR.

Robert: That's significant. Why isn't it shipped yet?

CTO Maria: It was deprioritised in Q2 to focus on activation rate, which was a board metric. We made the right call for the metric but it created a gap in our enterprise capability.

Robert: What's the timeline if we prioritise it now?

Maria: 6 weeks to build, 2 weeks to test and harden. So 8 weeks to GA.

Tom: Our biggest deal — Accenture — has a deadline of 8 weeks from today or they go with a competitor. We need to commit now.

Robert: Maria, can we commit to 8 weeks?

Maria: If I pull two senior engineers from the mobile app work, yes. But mobile slips by 6 weeks.

Robert: What's the revenue impact of mobile slipping?

Head of Product Anna: Mobile is a retention play, not an immediate revenue play. Slipping it 6 weeks has low near-term revenue risk but we lose momentum with the team.

Robert: I'm willing to accept that trade-off. Maria, please reprioritise SSO immediately. Tom, I need you to manage the Accenture relationship personally and keep me posted weekly.

Tom: Understood. I'll set up a weekly check-in with their procurement lead.

Robert: Good. What else is on the critical path?

Anna: Pricing page — our A/B test showed a 22% improvement in conversion with the new pricing layout, but engineering hasn't had capacity to implement it.

Robert: That's a direct revenue impact. Maria, how long?

Maria: Three days.

Robert: That should have been done last week. Please ship it this sprint, no exceptions.

Maria: Will do.

Robert: Any other blockers I need to know about?

Tom: Competitor launched a feature last week that three prospects have mentioned. It's an AI-generated weekly digest of activity. Worth tracking.

Anna: I'll do a competitive analysis and share findings by end of week.

Robert: Please do. Let's meet again in two weeks. Maria and Tom, I'll need a written status update on SSO by Monday morning.`,
  },
  {
    label: "🔍 Customer Discovery",
    meetingType: "Customer Discovery Call",
    value: `PM Sarah: Thanks for your time today. We're exploring how your team currently manages project reporting. Can you walk me through your current workflow?

Customer Alex: Sure. Every Friday I spend about 3 hours pulling data from 4 different tools — Jira, Google Sheets, Salesforce, and our internal BI dashboard — and compiling a status report for my VP.

Sarah: What's the most painful part of that process?

Alex: The BI dashboard doesn't have an export that's formatted correctly. I have to manually copy numbers into a slide deck. And then half the time the data is stale by the time I present it Monday morning.

Sarah: How often does stale data cause problems?

Alex: At least twice a month I'm presenting numbers that have already changed and my VP corrects me in the meeting. It's embarrassing and it erodes confidence in my reporting.

Sarah: What would your ideal solution look like?

Alex: Honestly? I want one place where I can see everything live. I don't need fancy features. I just need accurate, real-time data that I can present without manually touching it.

Sarah: How many people on your team have this problem?

Alex: All 8 of us. My manager actually budgeted for a solution but we evaluated three tools and none of them connected to all our data sources.

Sarah: Which data sources are must-haves vs nice-to-haves?

Alex: Must-haves are Jira and Salesforce. Google Sheets would be a huge bonus. Our internal BI tool has an API so that's possible too but secondary.

Sarah: What's the approximate budget your manager has allocated?

Alex: We have budget for up to $500/month for the team. We'd pay more if the time savings justified it. Right now I'm spending 12 hours a month just on these reports. My time is billed at $150/hour. The math makes sense for anything under $1800/month.

Sarah: Have you tried any AI tools for this?

Alex: We tried ChatGPT for summarising but the data entry was still manual. The problem is getting the data in cleanly, not summarising it.

Sarah: Last question — if we built this integration, what would success look like in 90 days?

Alex: If I can get my Friday report time from 3 hours to 30 minutes, that's a win. If the data is live and accurate, even better. And honestly if my VP stops correcting me in meetings, I'd consider that a personal success.`,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CLAUDE SYSTEM PROMPT
// ─────────────────────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are a world-class AI Meeting Intelligence Agent used by senior Product Managers at top tech companies.

Analyse the provided meeting transcript and extract comprehensive, structured notes.

CRITICAL OUTPUT RULES:
- Return ONLY a raw JSON object. Nothing else whatsoever.
- No markdown fences, no backticks, no explanation, no preamble.
- Start your response with { and end with }
- Use EXACTLY these camelCase field names

Required JSON schema:
{
  "title": "Sprint 14 Planning — Engineering & Product",
  "meetingType": "Sprint Planning",
  "duration": "~45 minutes (estimated)",
  "participants": ["Sarah (PM)", "James (Eng Lead)", "Lisa (Designer)"],
  "executiveSummary": "2-3 sentence summary of what was decided and why it matters. Be specific.",
  "keyDecisions": [
    {
      "id": 1,
      "decision": "SSO will be prioritised in Q3 over mobile app",
      "owner": "Maria (CTO)",
      "rationale": "9 enterprise deals blocked worth $300K ARR",
      "impact": "High"
    }
  ],
  "actionItems": [
    {
      "id": 1,
      "task": "Send updated roadmap with SSO as Q3 priority 1",
      "owner": "Anna (PM)",
      "deadline": "Friday EOD",
      "priority": "P1",
      "status": "Open"
    }
  ],
  "blockers": [
    {
      "id": 1,
      "blocker": "Staging environment credentials not received from DevOps",
      "raisedBy": "James",
      "assignedTo": "Sarah (PM)",
      "urgency": "High"
    }
  ],
  "keyThemes": [
    {
      "theme": "Enterprise Revenue Pressure",
      "description": "Multiple enterprise deals at risk due to missing SSO feature",
      "sentiment": "Negative",
      "mentions": 3
    }
  ],
  "followUps": [
    {
      "id": 1,
      "item": "Competitive analysis on AI weekly digest feature",
      "owner": "Anna",
      "by": "End of week"
    }
  ],
  "risks": [
    {
      "id": 1,
      "risk": "Mobile app delayed 6 weeks — team momentum impact",
      "severity": "Medium",
      "mitigation": "Communicate timeline to team, maintain morale"
    }
  ],
  "pmInsights": {
    "strategicTakeaway": "2-3 sentence PM-level strategic insight from this meeting referencing specific decisions and their business impact.",
    "nextMeetingFocus": "What should be reviewed or followed up in the next meeting?",
    "timeSensitive": "Most time-sensitive item from the meeting with specific deadline",
    "openQuestions": ["Question 1 that was raised but not answered", "Question 2 still unresolved"]
  }
}

Classification rules:
- actionItems priority: P1 = must happen this sprint/week, P2 = next week, P3 = backlog
- blockers urgency: Critical = blocks everything, High = blocks a key deliverable, Medium = creates friction, Low = minor
- keyThemes sentiment: Positive, Neutral, Negative
- risks severity: High = threatens sprint/quarter goal, Medium = manageable with effort, Low = minor
- Extract ONLY what was explicitly discussed — do not invent or assume
- Owner fields: use the person's name as spoken in the transcript
- If information is not available, use null — never fabricate`;

// ─────────────────────────────────────────────────────────────────────────────
// FUTURE FEATURES
// ─────────────────────────────────────────────────────────────────────────────
const FUTURE_FEATURES = [
  { icon: "🎙️", title: "Live Audio Transcription", desc: "Real-time meeting transcription using Whisper API — speak and watch notes appear instantly." },
  { icon: "📹", title: "Video File Upload", desc: "Upload .mp4 or .mov meeting recordings. Auto-transcribe then analyse." },
  { icon: "🔗", title: "Zoom / Meet Integration", desc: "Connect directly to Zoom or Google Meet to auto-pull transcripts after every meeting." },
  { icon: "📧", title: "Auto Email Summary", desc: "One click to send structured meeting notes to all participants via email." },
  { icon: "🎯", title: "Jira / Linear Sync", desc: "Push action items directly to Jira or Linear as tickets with assignees and due dates." },
  { icon: "📊", title: "Meeting Analytics Dashboard", desc: "Track decision velocity, blocker patterns, and action item completion rate across all meetings." },
  { icon: "🌍", title: "Multi-language Support", desc: "Analyse and summarise meetings in 12+ languages including Hindi, Spanish, French, and Mandarin." },
  { icon: "🤖", title: "Speaker Diarisation", desc: "Automatically identify and separate speakers from audio — no manual labelling needed." },
];

// ─────────────────────────────────────────────────────────────────────────────
// UTILITIES
// ─────────────────────────────────────────────────────────────────────────────
function extractJSON(raw) {
  if (!raw?.trim()) return null;
  let s = raw.replace(/```json\s*/gi, "").replace(/```\s*/gi, "").trim();
  const start = s.indexOf("{"), end = s.lastIndexOf("}");
  if (start !== -1 && end > start) s = s.slice(start, end + 1);
  try { return JSON.parse(s); } catch {}
  try {
    let fix = s;
    const ob = (fix.match(/\{/g) || []).length, cb = (fix.match(/\}/g) || []).length;
    const oa = (fix.match(/\[/g) || []).length, ca = (fix.match(/\]/g) || []).length;
    if ((fix.match(/"/g) || []).length % 2 !== 0) fix += '"';
    for (let i = 0; i < oa - ca; i++) fix += "]";
    for (let i = 0; i < ob - cb; i++) fix += "}";
    return JSON.parse(fix);
  } catch {}
  return null;
}

function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return { isMobile: w < 640, isTablet: w < 1024, width: w };
}

function sanitizeInput(text) {
  return text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
             .replace(/[<>]/g, " ").trim();
}

function copyToClipboard(text, setCopied) {
  navigator.clipboard.writeText(text).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  });
}

function exportCSV(notes) {
  const rows = [
    ["MEETING NOTES EXPORT"],
    ["Title", notes.title || ""],
    ["Type", notes.meetingType || ""],
    ["Duration", notes.duration || ""],
    ["Participants", (notes.participants || []).join("; ")],
    [""],
    ["EXECUTIVE SUMMARY"],
    [notes.executiveSummary || ""],
    [""],
    ["KEY DECISIONS", "Owner", "Rationale", "Impact"],
    ...(notes.keyDecisions || []).map(d => [`"${(d.decision||"").replace(/"/g,'""')}"`, d.owner||"", `"${(d.rationale||"").replace(/"/g,'""')}"`, d.impact||""]),
    [""],
    ["ACTION ITEMS", "Owner", "Deadline", "Priority", "Status"],
    ...(notes.actionItems || []).map(a => [`"${(a.task||"").replace(/"/g,'""')}"`, a.owner||"", a.deadline||"", a.priority||"", a.status||""]),
    [""],
    ["BLOCKERS", "Raised By", "Assigned To", "Urgency"],
    ...(notes.blockers || []).map(b => [`"${(b.blocker||"").replace(/"/g,'""')}"`, b.raisedBy||"", b.assignedTo||"", b.urgency||""]),
    [""],
    ["RISKS", "Severity", "Mitigation"],
    ...(notes.risks || []).map(r => [`"${(r.risk||"").replace(/"/g,'""')}"`, r.severity||"", `"${(r.mitigation||"").replace(/"/g,'""')}"`]),
    [""],
    ["FOLLOW-UPS", "Owner", "By"],
    ...(notes.followUps || []).map(f => [`"${(f.item||"").replace(/"/g,'""')}"`, f.owner||"", f.by||""]),
  ];
  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = CONFIG.exportFilename; a.click();
  URL.revokeObjectURL(url);
}

// ─────────────────────────────────────────────────────────────────────────────
// ERROR BOUNDARY
// ─────────────────────────────────────────────────────────────────────────────
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(e) { return { hasError: true, error: e }; }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.page }}>
        <div style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
          <h2 style={{ color: C.text, marginBottom: 8, fontFamily: "system-ui" }}>Something went wrong</h2>
          <p style={{ color: C.textMuted, marginBottom: 24, fontFamily: "system-ui" }}>{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()} style={{ padding: "10px 24px", borderRadius: 8, background: C.indigo, color: "white", border: "none", cursor: "pointer", fontWeight: 600, fontFamily: "system-ui" }}>Reload</button>
        </div>
      </div>
    );
    return this.props.children;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function MetricCard({ label, value, sub, color, icon }) {
  return (
    <div style={{ background: C.card, borderRadius: 12, padding: "16px 18px", border: `1.5px solid ${C.border}`, boxShadow: "0 1px 3px rgba(15,23,42,0.05)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</span>
        <span style={{ fontSize: 17 }}>{icon}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: color || C.text, letterSpacing: "-0.02em", marginBottom: 3 }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: C.textMuted }}>{sub}</div>}
    </div>
  );
}

function PriorityBadge({ p }) {
  const map = { P1: { bg: C.roseBg, text: C.rose, border: C.roseBorder }, P2: { bg: C.amberBg, text: C.amber, border: C.amberBorder }, P3: { bg: "#F1F5F9", text: C.textMuted, border: C.border } };
  const s = map[p] || map.P3;
  return <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700, background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>{p}</span>;
}

function UrgencyBadge({ u }) {
  const map = { Critical: { bg: C.roseBg, text: C.rose }, High: { bg: "#FFF5F5", text: C.rose }, Medium: { bg: C.amberBg, text: C.amber }, Low: { bg: C.tealBg, text: C.teal } };
  const s = map[u] || map.Medium;
  return <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: s.bg, color: s.text }}>{u}</span>;
}

function SeverityBadge({ s }) {
  const map = { High: { bg: C.roseBg, text: C.rose }, Medium: { bg: C.amberBg, text: C.amber }, Low: { bg: C.tealBg, text: C.teal } };
  const st = map[s] || map.Medium;
  return <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: st.bg, color: st.text }}>{s}</span>;
}

function ImpactBadge({ imp }) {
  const map = { High: C.rose, Medium: C.amber, Low: C.teal };
  const col = map[imp] || C.textMuted;
  return <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: col + "15", color: col }}>{imp}</span>;
}

function Section({ title, icon, color, bg, border, children, count }) {
  return (
    <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, overflow: "hidden", marginBottom: 14 }}>
      <div style={{ padding: "14px 18px", background: bg || C.card, borderBottom: `1px solid ${border || C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ fontSize: 16 }}>{icon}</span>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: color || C.text }}>{title}</span>
        </div>
        {count != null && <span style={{ padding: "2px 9px", borderRadius: 100, fontSize: 11, fontWeight: 700, background: (color || C.indigo) + "20", color: color || C.indigo }}>{count}</span>}
      </div>
      <div style={{ padding: "16px 18px" }}>{children}</div>
    </div>
  );
}

function ActionItem({ item, i }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.border}` }}>
      <div style={{ width: 24, height: 24, borderRadius: 6, border: `2px solid ${C.emeraldBorder}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
        <span style={{ fontSize: 10, color: C.emerald, fontWeight: 700 }}>{i + 1}</span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 13.5, color: C.text, fontWeight: 500, marginBottom: 6, lineHeight: 1.5 }}>{item.task}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {item.owner && <span style={{ fontSize: 11.5, color: C.textSub }}>👤 <strong>{item.owner}</strong></span>}
          {item.deadline && <span style={{ fontSize: 11.5, color: C.amber }}>📅 {item.deadline}</span>}
          {item.priority && <PriorityBadge p={item.priority} />}
        </div>
      </div>
    </div>
  );
}

function Decision({ item, i }) {
  return (
    <div style={{ padding: "12px 14px", borderRadius: 10, background: C.indigoBg, border: `1px solid ${C.indigoBorder}`, marginBottom: 10, animation: `fadeUp 0.4s ${i * 0.07}s both` }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 7 }}>
        <p style={{ fontSize: 13.5, color: C.text, fontWeight: 600, lineHeight: 1.5, flex: 1 }}>✅ {item.decision}</p>
        {item.impact && <ImpactBadge imp={item.impact} />}
      </div>
      {item.rationale && <p style={{ fontSize: 12, color: C.textSub, marginBottom: 5, lineHeight: 1.5 }}>💡 {item.rationale}</p>}
      {item.owner && <span style={{ fontSize: 11.5, color: C.indigo, fontWeight: 600 }}>Owner: {item.owner}</span>}
    </div>
  );
}

function BlockerItem({ item, i }) {
  return (
    <div style={{ padding: "12px 14px", borderRadius: 10, background: C.roseBg, border: `1px solid ${C.roseBorder}`, marginBottom: 10, animation: `fadeUp 0.4s ${i * 0.07}s both` }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
        <p style={{ fontSize: 13.5, color: C.text, fontWeight: 600, lineHeight: 1.5, flex: 1 }}>🚧 {item.blocker}</p>
        <UrgencyBadge u={item.urgency} />
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {item.raisedBy && <span style={{ fontSize: 11.5, color: C.textSub }}>Raised by: <strong style={{ color: C.text }}>{item.raisedBy}</strong></span>}
        {item.assignedTo && <span style={{ fontSize: 11.5, color: C.rose }}>→ Assigned to: <strong>{item.assignedTo}</strong></span>}
      </div>
    </div>
  );
}

function ShimmerBlock({ height = 16, width = "100%", mb = 8 }) {
  return <div style={{ height, width, borderRadius: 6, marginBottom: mb, background: "linear-gradient(90deg,#E8EDF4 0%,#F4F6FB 50%,#E8EDF4 100%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />;
}

function LoadingSkeleton() {
  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      <div style={{ textAlign: "center", fontSize: 13, color: C.textMuted, marginBottom: 20 }}>🧠 MeetingMind is reading your transcript and extracting insights...</div>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "18px", marginBottom: 14 }}>
          <ShimmerBlock height={14} width="40%" mb={16} />
          <ShimmerBlock height={12} width="90%" />
          <ShimmerBlock height={12} width="75%" />
          <ShimmerBlock height={12} width="60%" mb={0} />
        </div>
      ))}
    </div>
  );
}

function FuturePanel({ show, onToggle }) {
  return (
    <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 16, overflow: "hidden", marginTop: 20 }}>
      <button onClick={onToggle} aria-expanded={show} aria-label="Toggle roadmap panel" style={{ width: "100%", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "none", border: "none", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 16 }}>🗺️</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Product Roadmap & Future Features</span>
          <span style={{ padding: "2px 9px", borderRadius: 100, fontSize: 11, fontWeight: 600, background: C.violetBg, color: C.violet }}>8 planned</span>
        </div>
        <span style={{ fontSize: 18, color: C.textMuted, transition: "transform 0.2s", transform: show ? "rotate(180deg)" : "rotate(0)" }}>⌄</span>
      </button>
      {show && (
        <div style={{ borderTop: `1px solid ${C.border}`, padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, animation: "fadeUp 0.25s ease" }}>
          {FUTURE_FEATURES.map((f, i) => (
            <div key={i} style={{ background: "#FAFBFD", border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 20, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 5 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.55 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
function MeetingMindApp() {
  const [input, setInput]         = useState("");
  const [meetingType, setMeetingType] = useState("");
  const [phase, setPhase]         = useState("idle");
  const [notes, setNotes]         = useState(null);
  const [error, setError]         = useState("");
  const [exported, setExported]   = useState(false);
  const [copied, setCopied]       = useState(false);
  const [showFuture, setShowFuture] = useState(false);
  const [activeTab, setActiveTab] = useState("actions");
  const [isRecording, setIsRecording] = useState(false);
  const [recordText, setRecordText] = useState("");
  const resultsRef  = useRef(null);
  const recognitionRef = useRef(null);
  const { isMobile, isTablet } = useWindowWidth();

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (input.trim() && phase !== "loading") analyse();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [input, phase]);

  // Scroll to results
  useEffect(() => {
    if (phase === "done" && resultsRef.current) {
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  }, [phase]);

  // Live recording via Web Speech API
  function toggleRecording() {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setError("Live recording not supported in this browser. Try Chrome."); return; }
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    let finalTranscript = input;
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalTranscript += e.results[i][0].transcript + " ";
        else interim = e.results[i][0].transcript;
      }
      setInput(finalTranscript);
      setRecordText(interim);
    };
    rec.onend = () => { setIsRecording(false); setRecordText(""); };
    rec.onerror = (e) => { setError("Microphone error: " + e.error); setIsRecording(false); };
    recognitionRef.current = rec;
    rec.start();
    setIsRecording(true);
  }

  // File upload handler
  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      let text = evt.target.result;
      // Strip VTT/SRT timestamps
      text = text.replace(/^\d+\n\d{2}:\d{2}:\d{2}[.,]\d{3}\s-->\s\d{2}:\d{2}:\d{2}[.,]\d{3}\n/gm, "")
                 .replace(/^WEBVTT\n/m, "")
                 .replace(/<[^>]+>/g, " ")
                 .replace(/\n{3,}/g, "\n\n")
                 .trim();
      setInput(text);
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  async function analyse() {
    if (!input.trim() || phase === "loading") return;
    const clean = sanitizeInput(input);
    if (clean.length < 50) { setError("Please enter a longer transcript (at least 50 characters)."); return; }

    setPhase("loading"); setNotes(null); setError(""); setActiveTab("actions");

    try {
      const res = await fetch(CONFIG.apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": CLAUDE_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: CONFIG.model,
          max_tokens: CONFIG.maxTokens,
          system: SYSTEM_PROMPT,
          messages: [{
            role: "user",
            content: `Analyse this meeting transcript and return structured notes as raw JSON only, starting with {.\n\nMeeting Type: ${meetingType || "General"}\n\nTranscript:\n${clean.slice(0, CONFIG.maxInputChars)}`,
          }],
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error("Claude Error: " + data.error.message);
      const raw = data?.content?.find(b => b.type === "text")?.text ?? "";
      const parsed = extractJSON(raw);
      if (!parsed?.actionItems && !parsed?.keyDecisions) throw new Error("Could not parse AI response. Please retry.");
      setNotes(parsed);
      setPhase("done");
    } catch (e) {
      setError(e.message || "Unexpected error."); setPhase("error");
    }
  }

  function handleExport() { exportCSV(notes); setExported(true); setTimeout(() => setExported(false), 2500); }

  const charCount = input.length;
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  const TABS = [
    { id: "actions",   label: "Action Items",  icon: "✅", count: notes?.actionItems?.length },
    { id: "decisions", label: "Decisions",     icon: "⚖️", count: notes?.keyDecisions?.length },
    { id: "blockers",  label: "Blockers",      icon: "🚧", count: notes?.blockers?.length },
    { id: "followups", label: "Follow-ups",    icon: "📋", count: notes?.followUps?.length },
    { id: "risks",     label: "Risks",         icon: "⚠️", count: notes?.risks?.length },
    { id: "themes",    label: "Themes",        icon: "💡", count: notes?.keyThemes?.length },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.page, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @keyframes shimmer { from{background-position:200% 0} to{background-position:-200% 0} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        button, input, textarea, select { font-family: 'Inter', system-ui, sans-serif; }
        button:focus-visible { outline: 2px solid ${C.indigo}; outline-offset: 2px; border-radius: 6px; }
        @media(max-width:640px){.hide-mobile{display:none!important}}
      `}</style>

      {/* ── NAV */}
      <nav style={{ background: C.nav, height: 58, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#4F46E5,#7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🧠</div>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#F8FAFC", letterSpacing: "-0.01em" }}>{CONFIG.appName}</span>
          <span className="hide-mobile" style={{ fontSize: 12, color: "#334155", marginLeft: 4 }}>{CONFIG.appTagline}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {phase === "done" && (
            <>
              <button onClick={() => copyToClipboard(notes?.executiveSummary || "", setCopied)} aria-label="Copy summary" style={{ padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#94A3B8", cursor: "pointer" }}>
                {copied ? "✓ Copied" : "📋 Copy Summary"}
              </button>
              <button onClick={handleExport} aria-label="Export CSV" style={{ padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#94A3B8", cursor: "pointer" }}>
                {exported ? "✓ Done" : "⬇ Export"}
              </button>
            </>
          )}
          <span className="hide-mobile" style={{ fontSize: 11, color: "#334155" }}>v{CONFIG.version}</span>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "20px 16px" : "28px 24px", overflowX: "hidden" }}>

        {/* ── HEADER */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, color: C.text, letterSpacing: "-0.02em", marginBottom: 6 }}>AI Meeting Notes Agent</h1>
          <p style={{ fontSize: 14, color: C.textSub }}>Paste your meeting transcript, upload a file, or record live. MeetingMind extracts action items, decisions, blockers, and PM insights instantly. <strong style={{ color: C.teal }}>{CONFIG.timeSaved}.</strong></p>
        </div>

        {/* ── INPUT PANEL */}
        <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 16, padding: isMobile ? "16px" : "22px", marginBottom: 20, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>

          {/* Top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em", textTransform: "uppercase" }}>📝 Meeting Transcript</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {EXAMPLES.map((ex, i) => (
                <button key={i} onClick={() => { setInput(ex.value); setMeetingType(ex.meetingType); }} aria-label={`Load ${ex.label} example`} style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, border: `1px solid ${C.border}`, background: "#F8F9FC", color: C.textSub, cursor: "pointer" }}>{ex.label}</button>
              ))}
              <label aria-label="Upload transcript file" title="Upload .txt, .vtt, or .srt file" style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, border: `1px solid ${C.border}`, background: "#F8F9FC", color: C.textSub, cursor: "pointer" }}>
                📂 Upload
                <input type="file" accept=".txt,.vtt,.srt" onChange={handleFileUpload} style={{ display: "none" }} aria-label="Upload transcript file" />
              </label>
              <button onClick={toggleRecording} aria-label={isRecording ? "Stop recording" : "Start live recording"} style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, border: `1px solid ${isRecording ? C.roseBorder : C.border}`, background: isRecording ? C.roseBg : "#F8F9FC", color: isRecording ? C.rose : C.textSub, cursor: "pointer", animation: isRecording ? "pulse 1.5s infinite" : "none" }}>
                {isRecording ? "⏹ Stop" : "🎙️ Record"}
              </button>
            </div>
          </div>

          {/* Meeting type selector */}
          <select value={meetingType} onChange={e => setMeetingType(e.target.value)} aria-label="Select meeting type" style={{ width: "100%", padding: "9px 12px", border: `1.5px solid ${C.border}`, borderRadius: 8, fontSize: 13, color: C.text, background: "#FAFBFD", marginBottom: 10, outline: "none" }}>
            <option value="">Select meeting type (optional)</option>
            {["Sprint Planning", "Daily Standup", "Product Review", "Stakeholder / Exec Meeting", "Customer Discovery Call", "Design Review", "Retrospective", "1:1", "All Hands", "Other"].map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          {/* Transcript textarea */}
          <textarea
            value={input}
            onChange={e => setInput(e.target.value.slice(0, CONFIG.maxInputChars))}
            aria-label="Enter meeting transcript"
            placeholder={"Paste your meeting transcript here — speaker names, timestamps, notes, anything.\n\nExample:\nSarah (PM): Let's align on sprint priorities for next week.\nJames (Eng): We still have the auth refactor to finish from last sprint...\n\nOr click one of the example buttons above, upload a .txt/.vtt file, or hit Record to capture live audio."}
            style={{ width: "100%", minHeight: 200, padding: "14px 16px", border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 13, color: C.text, background: "#FAFBFD", lineHeight: 1.7, resize: "vertical", outline: "none", transition: "border-color 0.2s" }}
            onFocus={e => e.target.style.borderColor = C.indigo}
            onBlur={e => e.target.style.borderColor = C.border}
          />

          {/* Live recording interim */}
          {isRecording && recordText && (
            <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 8, background: C.roseBg, border: `1px solid ${C.roseBorder}`, fontSize: 12, color: C.rose, animation: "pulse 1.5s infinite" }}>
              🎙️ {recordText}
            </div>
          )}

          {/* Bottom bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, flexWrap: "wrap", gap: 10 }}>
            <span style={{ fontSize: 12, color: C.textMuted }}>
              {wordCount > 0 ? `${wordCount} words · ${charCount} chars` : "No transcript yet"}{wordCount > 0 ? " · Ctrl+Enter to analyse" : ""}
            </span>
            <div style={{ display: "flex", gap: 10 }}>
              {phase === "done" && (
                <button onClick={() => { setPhase("idle"); setNotes(null); setInput(""); setMeetingType(""); }} aria-label="Reset" style={{ padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600, border: `1.5px solid ${C.border}`, background: C.card, color: C.textSub, cursor: "pointer" }}>↺ Reset</button>
              )}
              <button onClick={analyse} disabled={!input.trim() || phase === "loading"} aria-label="Analyse meeting transcript" style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 26px", borderRadius: 10, fontSize: 14, fontWeight: 700, background: (!input.trim() || phase === "loading") ? "#E8EDF4" : "linear-gradient(135deg,#4F46E5 0%,#7C3AED 100%)", color: (!input.trim() || phase === "loading") ? C.textMuted : "white", border: "none", cursor: (!input.trim() || phase === "loading") ? "not-allowed" : "pointer", boxShadow: (!input.trim() || phase === "loading") ? "none" : "0 4px 18px rgba(79,70,229,0.30)", transition: "all 0.2s" }}>
                {phase === "loading" ? <><div style={{ width: 15, height: 15, border: "2.5px solid #CBD5E1", borderTopColor: C.indigo, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Analysing...</> : "🧠 Extract Notes"}
              </button>
            </div>
          </div>
        </div>

        {/* ── ERROR */}
        {(phase === "error" || error) && (
          <div style={{ background: C.roseBg, border: `1px solid ${C.roseBorder}`, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, animation: "fadeUp 0.3s ease" }}>
            <span style={{ fontSize: 13.5, color: C.rose }}>⚠️ {error}</span>
            <button onClick={() => { setPhase("idle"); setError(""); }} aria-label="Dismiss error" style={{ padding: "5px 14px", borderRadius: 8, border: `1px solid ${C.roseBorder}`, background: "white", color: C.rose, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Retry</button>
          </div>
        )}

        {/* ── LOADING */}
        {phase === "loading" && <LoadingSkeleton />}

        {/* ── RESULTS */}
        {phase === "done" && notes && (
          <div ref={resultsRef} style={{ animation: "fadeUp 0.4s ease" }}>

            {/* Meeting header card */}
            <div style={{ background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)", borderRadius: 16, padding: "20px 24px", marginBottom: 16, color: "white" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em", marginBottom: 6 }}>MEETING NOTES</div>
                  <h2 style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, letterSpacing: "-0.01em", marginBottom: 6 }}>{notes.title || "Meeting Notes"}</h2>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {notes.meetingType && <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>📌 {notes.meetingType}</span>}
                    {notes.duration && <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>⏱️ {notes.duration}</span>}
                    {notes.participants?.length > 0 && <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>👥 {notes.participants.length} participants</span>}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button onClick={handleExport} aria-label="Export notes as CSV" style={{ padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 600, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", color: "white", cursor: "pointer" }}>⬇ Export CSV</button>
                  <button onClick={() => copyToClipboard(notes?.executiveSummary || "", setCopied)} aria-label="Copy summary" style={{ padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 600, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", color: "white", cursor: "pointer" }}>{copied ? "✓ Copied" : "📋 Copy Summary"}</button>
                </div>
              </div>
            </div>

            {/* Metric cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 16 }}>
              <MetricCard label="Action Items" value={String(notes.actionItems?.length || 0)} sub="to follow up" icon="✅" color={C.emerald} />
              <MetricCard label="Decisions" value={String(notes.keyDecisions?.length || 0)} sub="agreed in meeting" icon="⚖️" color={C.indigo} />
              <MetricCard label="Blockers" value={String(notes.blockers?.length || 0)} sub="need resolution" icon="🚧" color={C.rose} />
              <MetricCard label="Risks" value={String(notes.risks?.length || 0)} sub="flagged" icon="⚠️" color={C.amber} />
              <MetricCard label="Participants" value={String(notes.participants?.length || 0)} sub="in this meeting" icon="👥" color={C.sky} />
            </div>

            {/* Executive summary */}
            {notes.executiveSummary && (
              <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderLeft: `4px solid ${C.indigo}`, borderRadius: 12, padding: "18px 20px", marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.indigo, letterSpacing: "0.06em", marginBottom: 10 }}>🧠 EXECUTIVE SUMMARY</div>
                <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7, marginBottom: notes.pmInsights ? 16 : 0 }}>{notes.executiveSummary}</p>
                {notes.pmInsights && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
                    {notes.pmInsights.strategicTakeaway && (
                      <div style={{ background: C.indigoBg, border: `1px solid ${C.indigoBorder}`, borderRadius: 10, padding: "12px 14px" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: C.indigo, letterSpacing: "0.06em", marginBottom: 6 }}>🎯 STRATEGIC TAKEAWAY</div>
                        <p style={{ fontSize: 12.5, color: C.text, lineHeight: 1.55 }}>{notes.pmInsights.strategicTakeaway}</p>
                      </div>
                    )}
                    {notes.pmInsights.timeSensitive && (
                      <div style={{ background: C.roseBg, border: `1px solid ${C.roseBorder}`, borderRadius: 10, padding: "12px 14px" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: C.rose, letterSpacing: "0.06em", marginBottom: 6 }}>⚡ MOST TIME-SENSITIVE</div>
                        <p style={{ fontSize: 12.5, color: C.text, lineHeight: 1.55 }}>{notes.pmInsights.timeSensitive}</p>
                      </div>
                    )}
                    {notes.pmInsights.nextMeetingFocus && (
                      <div style={{ background: C.tealBg, border: `1px solid ${C.tealBorder}`, borderRadius: 10, padding: "12px 14px" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: C.teal, letterSpacing: "0.06em", marginBottom: 6 }}>📅 NEXT MEETING FOCUS</div>
                        <p style={{ fontSize: 12.5, color: C.text, lineHeight: 1.55 }}>{notes.pmInsights.nextMeetingFocus}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Open questions */}
            {notes.pmInsights?.openQuestions?.length > 0 && (
              <div style={{ background: C.amberBg, border: `1px solid ${C.amberBorder}`, borderRadius: 12, padding: "14px 18px", marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.amber, letterSpacing: "0.06em", marginBottom: 10 }}>❓ OPEN QUESTIONS (unresolved)</div>
                {notes.pmInsights.openQuestions.map((q, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                    <span style={{ color: C.amber, fontWeight: 700, fontSize: 13 }}>{i + 1}.</span>
                    <span style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{q}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tabbed detail sections */}
            <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, overflow: "hidden", marginBottom: 14 }}>
              {/* Tab bar */}
              <div style={{ display: "flex", overflowX: "auto", borderBottom: `1px solid ${C.border}`, background: "#F8F9FC" }}>
                {TABS.filter(t => (t.count || 0) > 0).map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} aria-label={`Show ${tab.label}`} style={{ padding: "12px 16px", whiteSpace: "nowrap", fontSize: 13, fontWeight: activeTab === tab.id ? 700 : 500, color: activeTab === tab.id ? C.indigo : C.textSub, background: "none", border: "none", borderBottom: `2.5px solid ${activeTab === tab.id ? C.indigo : "transparent"}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.15s" }}>
                    {tab.icon} {tab.label}
                    {(tab.count || 0) > 0 && <span style={{ padding: "1px 6px", borderRadius: 100, fontSize: 11, fontWeight: 700, background: activeTab === tab.id ? C.indigoBg : C.border, color: activeTab === tab.id ? C.indigo : C.textMuted }}>{tab.count}</span>}
                  </button>
                ))}
              </div>
              {/* Tab content */}
              <div style={{ padding: "16px 18px" }}>
                {activeTab === "actions" && (
                  notes.actionItems?.length > 0
                    ? notes.actionItems.map((item, i) => <ActionItem key={i} item={item} i={i} />)
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No action items extracted.</p>
                )}
                {activeTab === "decisions" && (
                  notes.keyDecisions?.length > 0
                    ? notes.keyDecisions.map((item, i) => <Decision key={i} item={item} i={i} />)
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No key decisions extracted.</p>
                )}
                {activeTab === "blockers" && (
                  notes.blockers?.length > 0
                    ? notes.blockers.map((item, i) => <BlockerItem key={i} item={item} i={i} />)
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No blockers identified. 🎉</p>
                )}
                {activeTab === "followups" && (
                  notes.followUps?.length > 0
                    ? notes.followUps.map((f, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                          <span style={{ width: 22, height: 22, borderRadius: "50%", background: C.skyBg, border: `1px solid ${C.skyBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.sky, flexShrink: 0 }}>{i + 1}</span>
                          <div>
                            <p style={{ fontSize: 13.5, color: C.text, marginBottom: 4 }}>{f.item}</p>
                            <div style={{ display: "flex", gap: 12 }}>
                              {f.owner && <span style={{ fontSize: 11.5, color: C.textSub }}>👤 {f.owner}</span>}
                              {f.by && <span style={{ fontSize: 11.5, color: C.amber }}>📅 {f.by}</span>}
                            </div>
                          </div>
                        </div>
                      ))
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No follow-ups noted.</p>
                )}
                {activeTab === "risks" && (
                  notes.risks?.length > 0
                    ? notes.risks.map((r, i) => (
                        <div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: C.amberBg, border: `1px solid ${C.amberBorder}`, marginBottom: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                            <p style={{ fontSize: 13.5, color: C.text, fontWeight: 600, flex: 1 }}>⚠️ {r.risk}</p>
                            <SeverityBadge s={r.severity} />
                          </div>
                          {r.mitigation && <p style={{ fontSize: 12, color: C.textSub, lineHeight: 1.5 }}>💡 Mitigation: {r.mitigation}</p>}
                        </div>
                      ))
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No risks flagged. ✅</p>
                )}
                {activeTab === "themes" && (
                  notes.keyThemes?.length > 0
                    ? notes.keyThemes.map((t, i) => {
                        const sentCol = t.sentiment === "Positive" ? C.teal : t.sentiment === "Negative" ? C.rose : C.amber;
                        return (
                          <div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: "#FAFBFD", border: `1px solid ${C.border}`, marginBottom: 10 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                              <p style={{ fontSize: 13.5, color: C.text, fontWeight: 700 }}>💡 {t.theme}</p>
                              <div style={{ display: "flex", gap: 6 }}>
                                {t.mentions > 0 && <span style={{ padding: "2px 7px", borderRadius: 100, fontSize: 11, fontWeight: 700, background: C.indigoBg, color: C.indigo }}>{t.mentions}x</span>}
                                <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: sentCol + "18", color: sentCol }}>{t.sentiment}</span>
                              </div>
                            </div>
                            {t.description && <p style={{ fontSize: 12.5, color: C.textSub, lineHeight: 1.55 }}>{t.description}</p>}
                          </div>
                        );
                      })
                    : <p style={{ color: C.textMuted, fontSize: 13 }}>No themes extracted.</p>
                )}
              </div>
            </div>

            {/* Participants */}
            {notes.participants?.length > 0 && (
              <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "14px 18px", marginBottom: 14, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, marginRight: 4 }}>👥 PARTICIPANTS:</span>
                {notes.participants.map((p, i) => (
                  <span key={i} style={{ padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 600, background: C.indigoBg, color: C.indigo, border: `1px solid ${C.indigoBorder}` }}>{p}</span>
                ))}
              </div>
            )}

            <p style={{ fontSize: 12, color: C.textMuted, textAlign: "center", marginTop: 8, marginBottom: 0 }}>
              {notes.actionItems?.length || 0} action items · {notes.keyDecisions?.length || 0} decisions · {notes.blockers?.length || 0} blockers extracted by MeetingMind AI
            </p>
          </div>
        )}

        {/* Future Features */}
        <FuturePanel show={showFuture} onToggle={() => setShowFuture(p => !p)} />

        {/* About panel */}
        <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "18px 20px", marginTop: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em", marginBottom: 12 }}>ℹ️ ABOUT THIS TOOL</div>
          <p style={{ fontSize: 13, color: C.textSub, lineHeight: 1.65, marginBottom: 10 }}>
            <strong style={{ color: C.text }}>MeetingMind</strong> is an AI-powered meeting intelligence agent built to eliminate manual note-taking. It uses Claude Sonnet to extract structured PM outputs from any meeting transcript — action items with owners, key decisions with rationale, blockers, risks, and strategic insights. Built as part of a PM portfolio to demonstrate applied AI product thinking.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: 12, color: C.teal, fontWeight: 600 }}>✅ {CONFIG.timeSaved}</span>
            <span style={{ fontSize: 12, color: C.textMuted }}>· Supports paste, file upload (.txt, .vtt, .srt), and live browser recording</span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "center", marginTop: 24, paddingBottom: 24 }}>
          {["Claude Sonnet 4.6", "Anthropic API", "Meeting Intelligence", "Voice-to-Text", "PM Tooling", `Built by ${CONFIG.builtBy}`].map(t => (
            <span key={t} style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11.5, background: "white", border: `1px solid ${C.border}`, color: C.textMuted, fontWeight: 500 }}>{t}</span>
          ))}
        </div>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MeetingMindApp />
    </ErrorBoundary>
  );
}
