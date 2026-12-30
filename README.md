# ResearchGraph 🔬

**Explore research papers. Discover connections. Find new directions.**

ResearchGraph is an AI-assisted research exploration tool designed to help users understand research papers, visualise relationships between them, and explore potential research directions.

The project is currently a work in progress, with its existing features being refined and additional improvements under development.

## ✨ Features

- **PDF Upload & Analysis** — Upload research papers and extract their content and metadata.
- **Research Graph** — Visualise relationships between uploaded papers through an interactive graph.
- **Paper Exploration** — Explore paper details, similarities, and citation relationships.
- **Research Opportunities** — Explore potential research directions based on information extracted from uploaded papers.
- **Research Mentor** — Ask questions about your uploaded papers and retrieve answers with relevant page references.
- **User Authentication** — Sign in and manage access through Supabase authentication.

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL, Supabase, pgvector |
| Authentication & Storage | Supabase Auth, Supabase Storage |
| Local AI | Ollama (used in local testing) |
| Additional AI integrations | Groq, Gemini |
| PDF Processing | PyMuPDF |
| Graph & Similarity | NetworkX, scikit-learn |

## ⚙️ How it works

1. Upload research papers in PDF format.
2. Extract text and relevant information from the papers.
3. Generate embeddings and identify similarities between papers.
4. Build an interactive graph to explore their relationships.
5. Explore research opportunities and ask questions through the Research Mentor.

## 🤖 AI & Development

ResearchGraph has been developed with **Claude Code** as an AI coding assistant.

Local Ollama models were used during development and testing. Groq and Gemini integrations are also present in the codebase, but their API keys have not yet been configured in the current setup.

## 🚧 What's in progress?

ResearchGraph is still evolving. Some of the improvements being explored include:

- **Landing Page:** Creating an introductory page before the login screen.
- **Guest Access:** Exploring a way to try the application without mandatory registration.
- **Privacy & Data Access:** Reviewing authentication, user-level data isolation, and file access controls.
- **AI Integration:** Configuring and testing additional AI providers.
- **Deployment:** Working towards a more accessible and reliable public demo.

These are planned improvements, not features currently advertised as complete.

## 🚀 Getting Started

To explore the project locally, follow the [Setup Guide](SETUP.md).

You'll find configuration instructions, environment variables, dependencies, and steps for running the frontend and backend.

## 📁 Project Documentation

- [Setup Guide](SETUP.md)
- [Project Status](PROJECT_STATUS.md)
- [Technical Documentation](docs/)

---

*ResearchGraph is an ongoing project — built to make exploring research a little more connected.*
