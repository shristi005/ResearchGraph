
# ResearchGraph — Project Status

ResearchGraph is an ongoing project. This document describes the current implementation, testing status, known limitations, and planned improvements.

## 1. Implemented

The following components and functionality have been added to the codebase:

- React and Vite frontend.
- Python and FastAPI backend.
- Supabase authentication integration.
- PostgreSQL database integration and SQL migration.
- PDF upload, storage, and processing components.
- AI provider integrations for Groq and Gemini.
- Embedding generation and similarity-based retrieval components.
- Interactive research graph functionality.
- Research Mentor and paper-related question-answering components.
- Backend configuration, API routes, and environment variable templates.
- Automated tests and scripts for provider checks, benchmarking, and migration.

**Note:** Implementation does not necessarily mean that a feature has been tested against a live service or verified end to end.

## 2. Verified

The following checks were actually executed in the available development environment:

| Check | Result |
|---|---|
| Python syntax compilation | Passed |
| AI layer unit tests | 26/26 passed |
| AI provider handling with a simulated HTTP server | Passed in unit tests |
| Live-check script with a simulated server | 16/17 passed |
| SQLite-to-Supabase migration dry run using synthetic data | Passed |

The simulated provider tests validate application logic and error handling. They do not establish that real Groq or Gemini services work correctly.

## 3. Not Yet Verified

The following areas still require testing in an environment with the necessary dependencies, credentials, and external services.

### AI integrations
- Real Groq and Gemini API requests.
- Model availability and provider-specific rate limits.
- Embedding quality and retrieval accuracy.
- AI fallback behaviour with live providers.

### Database and authentication
- Supabase SQL migration execution.
- PostgreSQL and pgvector operations.
- Row-level security and Storage policies.
- User-level data isolation.
- Authentication and token handling against a live Supabase project.

### Frontend and application
- Frontend dependency installation and production build.
- Complete authentication flow.
- PDF upload and analysis against live backend services.
- Research graph and Research Mentor end-to-end behaviour.

### Testing and deployment
- Two-user isolation tests.
- Real-provider benchmarks.
- Six-paper clustering and retrieval benchmarks.
- Visual regression testing.
- Render and Vercel deployment.

The repository includes scripts and instructions for several of these checks. Their presence should not be interpreted as completed test results.

## 4. Current Limitations

- Groq and Gemini integrations require API credentials before live use.
- The current setup has not been fully verified against real external providers.
- The previous Cloudflare tunnel used for demonstrations is no longer active.
- A permanent public demo is not currently available.
- Guest access without registration is not yet available as a public application feature.
- A dedicated landing page is still planned.

## 5. Planned Improvements

- [ ] Add a landing page introducing ResearchGraph.
- [ ] Explore guest access without mandatory registration.
- [ ] Review authentication, data isolation, and file access controls.
- [ ] Configure and verify hosted AI providers.
- [ ] Improve application testing and reliability.
- [ ] Set up a stable public deployment and demo.

## 6. Development Notes

Claude Code was used as an AI coding assistant during development.

The project has gone through multiple implementation and experimentation stages. Earlier local Ollama experimentation was part of the development process, but the Ollama implementation was removed from the current codebase.

Development, integration, testing, and documentation are ongoing.

---

**Status:** Work in progress.

This document reflects the available implementation and testing information. Features and integrations should be considered fully verified only after the corresponding tests have been executed successfully.
