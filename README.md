# Curalink Frontend

Frontend for the Curalink AI Medical Research Assistant.

This application delivers a polished chat interface where users ask clinical research questions and receive evidence-backed responses generated from multiple medical sources and a structured LLM pipeline.

---

## 🚀 Project Summary

Curalink is a conversational research assistant that combines:

- A responsive **React + Vite** chat frontend
- A **Node.js + Express** backend API
- Multi-source retrieval from **PubMed, OpenAlex, and ClinicalTrials**
- Strict prompt engineering to generate **structured JSON** responses
- Session-aware follow-up conversations and query history

---

## 🌟 Key Frontend Features

- Chat UI with user/assistant message bubbles
- Editable patient profile fields (name, disease, location)
- Inline “AI is thinking” animation while awaiting backend responses
- Architecture overview page with project design and API reference
- Responsive layout optimized for desktop and mobile devices
- Live telemetry and search statistics after each question

---

## 🛠️ Technologies Used

- **React** for the user interface
- **TypeScript** for type-safe development
- **Vite** for rapid development and production building
- **CSS** for custom animations and polished styling
- **Fetch API** for backend communication

---

## 🚀 Local Setup

### Install dependencies

```bash
cd frontend
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

> Note: The frontend expects the backend to be running and accessible at the `VITE_API_BASE_URL` configured in `vite.config.ts`.

---

## ⚙️ Environment Variables

Use a `.env` file in the `frontend/` folder if you need to override the API base URL:

```env
VITE_API_BASE_URL=http://localhost:8080
```

---

## 🧠 How the Frontend Works

1. User types a question in the chat input.
2. The frontend sends a request to `/api/research` with the session, patient profile, disease, and query.
3. The backend returns a structured response containing condition overview, research insights, clinical trials, sources, and follow-up suggestions.
4. The frontend displays the answer and updates the conversation history.
5. When the backend is processing, the UI shows an inline loading indicator instead of changing button text.

---

## 📁 Frontend Structure

Key files:

- `src/App.tsx` — main chat application, architecture page, API integration
- `src/App.css` — app styling, chat layout, page visuals, and animations
- `src/main.tsx` — React entry point
- `public/` — static assets served by Vite

---

## 🔍 Recommended Workflow

For full-stack development, run both the backend and frontend concurrently:

```bash
# backend terminal
cd backend
npm install
npm run dev

# frontend terminal
cd frontend
npm install
npm run dev
```

Then open the Vite URL shown in the frontend terminal.

---

## 💡 Tips for Developers

- Keep the backend URL consistent between `vite.config.ts` and the `.env` file.
- Use browser devtools to inspect API requests and JSON payloads.
- Use the architecture page to quickly understand system behavior.
- Keep frontend and backend dependency versions aligned for smooth integration.

---

## 📚 Useful Links

- Vite: https://vitejs.dev
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org

---

## 📄 License

This frontend is part of the Curalink project and is provided for demonstration and development purposes.
