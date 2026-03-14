# 🧠 MeetingMind — AI Meeting Intelligence Agent

> Part of Shivani Chaudhary's PM Portfolio · POC #5

MeetingMind transforms raw meeting transcripts into structured PM notes in seconds. No more manual note-taking — paste your transcript, upload a file, or record live, and Claude AI extracts everything that matters.

**Saves ~2 hours of manual note-taking per meeting.**

---

## What It Does

| Output | Description |
|--------|-------------|
| ✅ Action Items | Owner, deadline, priority (P1/P2/P3) |
| ⚖️ Key Decisions | What was agreed, who decided, why |
| 🚧 Blockers | What's blocking progress and who owns resolution |
| ⚠️ Risks | Flagged risks with severity and mitigation |
| 📋 Follow-ups | Items to revisit in next meeting |
| 💡 Key Themes | Recurring topics with sentiment |
| 🧠 PM Insights | Strategic takeaway, time-sensitive items, open questions |

---

## Supported Input Methods

- **Paste transcript** — any format, speaker labels or not
- **File upload** — `.txt`, `.vtt` (Zoom/Meet captions), `.srt` subtitles
- **Live recording** — browser microphone via Web Speech API (Chrome)

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Add your Anthropic API key
# Open src/App.jsx and find line ~30:
# const CLAUDE_KEY = "PASTE_YOUR_ANTHROPIC_KEY_HERE";
# Replace with your key from console.anthropic.com

# 3. Run
npm run dev
# Opens at http://localhost:5175
```

### Vercel Deployment
```bash
# Set environment variable in Vercel dashboard:
VITE_CLAUDE_API_KEY=your_key_here

# Then deploy
npm run build
```

---

## Tech Stack

- React 18 + Vite
- Claude Sonnet (claude-sonnet-4-20250514)
- Anthropic API
- Web Speech API (live recording)
- Pure CSS animations

---

## Example Meeting Types

- 🏃 Sprint Planning
- 📊 Product Review / Demo
- 🤝 Stakeholder / Exec Meeting
- 🔍 Customer Discovery Call

---

*Built by Shivani Chaudhary · PM Portfolio 2026*
