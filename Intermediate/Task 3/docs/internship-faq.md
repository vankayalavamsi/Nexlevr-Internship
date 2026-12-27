# Nexlevr Internship FAQ

> The short FAQ the AI helper answers from — Intermediate Quest 3.
> Updated 2026-12-24 · Source of truth: `data/faq.json` (rendered live on `/apply`)

**1. What is the Nexlevr internship?**
A learn-by-building program at Nexlevr, an AI-native studio. You pick a role, complete real tasks — not quizzes — and earn verifiable proof of work you can show anywhere.

**2. Who can apply?**
Students and early builders from anywhere — Nexlevr is remote-first and worldwide. There is no degree gate; proof of work beats pedigree.

**3. How much does it cost?**
Nothing. Nexlevr tasks, learning resources and certificates are free.

**4. How do I apply?**
Use the application form on this page: your name, email, one domain (AI Engineering, Frontend, Backend, Design, Data or Product), an optional portfolio link and a short note. One application per person — the recruiting desk reviews weekly.

**5. What happens after I apply?**
Your application lands in the recruiting tracker. The desk reads new entries every Monday and replies by email. Shortlisted applicants get a small paid task — a real slice of Nexlevr work.

**6. How long until I hear back?**
Reviews happen weekly, so most applicants hear back within one to two weeks by email.

**7. Do I get a certificate?**
Yes. Every Nexlevr internship certificate carries a unique ID that anyone can check on the certificate lookup page — the same way nexlevr.app/verify works.

**8. Is it self-paced?**
Yes. Tasks are self-paced: track quests unlock in order as you clear them, and your progress is saved on your device.

---

## How the helper uses this FAQ

The AI helper on `/apply` is **grounded strictly in this FAQ**:

1. Your question is matched against these eight entries (keyword + fuzzy retrieval).
2. The best matches are handed to the language model with a strict system prompt: *answer only from the FAQ, cite the entry, and say when something isn't covered.*
3. If the AI service is unreachable, the helper falls back to answering with the best-matching FAQ entry directly — it never invents information.

So an answer for "Do I get a certificate?" can only come from entry 7 — never from the model's imagination.
