import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

type ApiResponse = {
  sessionId: string;
  cacheHit: boolean;
  expandedQueries: string[];
  retrieval: {
    totalCandidates: number;
    sourceCounts: Record<string, number>;
  };
  answer: {
    conditionOverview: string;
    researchInsights: Array<{ title: string; summary: string; keyFinding: string; sourceId: string }>;
    clinicalTrials: Array<{
      title: string;
      recruitingStatus: string;
      eligibilityCriteria: string;
      location: string;
      contactInformation: string;
      sourceId: string;
    }>;
    sources: Array<{
      sourceId: string;
      title: string;
      authors: string[];
      year?: number;
      platform: string;
      url?: string;
      supportingSnippet: string;
    }>;
    followUpSuggestions: string[];
    safetyDisclaimer: string;
  };
  timings: { elapsedMs: number };
  warnings: string[];
};

function App() {
  const [sessionId, setSessionId] = useState<string>("");
  const [patientName, setPatientName] = useState("John Smith");
  const [disease, setDisease] = useState("Lung cancer");
  const [location, setLocation] = useState("Toronto, Canada");
  const [editingSettings, setEditingSettings] = useState(false);
  const [chatInput, setChatInput] = useState("Can I take Vitamin D?");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "assistant"; text: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [view, setView] = useState<"chat" | "architecture">("chat");

  const sourceCountText = useMemo(() => {
    if (!response) return "-";
    return Object.entries(response.retrieval.sourceCounts)
      .map(([source, count]) => `${source}: ${count}`)
      .join(" | ");
  }, [response]);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

  function buildAssistantText(data: ApiResponse): string {
    if (!data.answer) return "I found research but could not summarize it.";
    const overview = data.answer.conditionOverview || "";
    const firstInsight = data.answer.researchInsights[0]?.summary || "";
    return [overview, firstInsight].filter(Boolean).join("\n\n");
  }

  function ArchitecturePage() {
    return (
      <section className="architecture-page">
        <header className="architecture-header">
          <div>
            <h2>Curalink Architecture</h2>
            <p className="subtitle">Evidence-Grounded Medical Research Assistant with Multi-Source Retrieval</p>
          </div>
          <div className="tags">
            <span className="tag">React + Vite</span>
            <span className="tag">Node.js + Express</span>
            <span className="tag">LLM-Grounded</span>
            <span className="tag">MongoDB Session Store</span>
          </div>
        </header>

        <section className="section">
          <h3>01. Project Overview</h3>
          <p>
            Curalink is a conversational medical research assistant designed to answer clinical questions with
            traceable evidence. The app combines a reactive frontend chat experience with a backend pipeline that
            expands user queries, retrieves from multiple medical sources, reranks results, and generates a
            structured JSON response from an LLM.
          </p>
          <div className="grid-2">
            <div className="card">
              <h4>The Problem</h4>
              <ul>
                <li>Users need concise, evidence-backed answers to clinical research questions.</li>
                <li>Single-source retrieval and ungrounded LLM responses can produce hallucinations.</li>
                <li>Follow-up questions require session-aware context to make sense.</li>
              </ul>
            </div>
            <div className="card highlight-card">
              <h4>The Solution</h4>
              <ul>
                <li>Use query expansion and multi-source search to gather the most relevant medical documents.</li>
                <li>Rerank evidence by relevance, recency, and source credibility.</li>
                <li>Build a strict prompt that forces the LLM to return valid JSON and cite the right evidence.</li>
                <li>Preserve session turns so users can ask follow-up questions naturally.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>02. System Architecture</h3>
          <p className="section-desc">
            The application is architected as a modern SPA frontend paired with a stateless backend that organizes
            retrieval, ranking, and inference in a deterministic research pipeline.
          </p>
          <div className="architecture-visual">
            <div className="architecture-box frontend-box">
              <strong>Frontend</strong>
              <p>Chat UI, session tracking, request orchestration.</p>
            </div>
            <div className="architecture-arrow">→</div>
            <div className="architecture-box api-box">
              <strong>API</strong>
              <p><code>POST /api/research</code></p>
            </div>
            <div className="architecture-arrow">→</div>
            <div className="architecture-box backend-box">
              <strong>Backend Pipeline</strong>
              <p>Query expansion → retrieval → reranking → prompt generation → LLM inference.</p>
            </div>
            <div className="architecture-arrow">→</div>
            <div className="architecture-box db-box">
              <strong>Data Store</strong>
              <p>MongoDB session history, cache, telemetry.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>03. Technology Stack</h3>
          <div className="table-container">
            <table className="tech-table">
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Technology</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Frontend</strong></td>
                  <td>React + Vite</td>
                  <td>SPA chat interaction, session control, API integration</td>
                </tr>
                <tr>
                  <td><strong>Backend</strong></td>
                  <td>Node.js + Express</td>
                  <td>REST orchestration, validation, business logic</td>
                </tr>
                <tr>
                  <td><strong>LLM Engine</strong></td>
                  <td>Ollama / HF Router</td>
                  <td>Structured answer generation with JSON-safe fallback</td>
                </tr>
                <tr>
                  <td><strong>Primary DB</strong></td>
                  <td>MongoDB</td>
                  <td>Session turns, cache records, telemetry</td>
                </tr>
                <tr>
                  <td><strong>Retrieval Sources</strong></td>
                  <td>PubMed, OpenAlex, ClinicalTrials</td>
                  <td>Multi-source medical evidence aggregation</td>
                </tr>
                <tr>
                  <td><strong>Prompt Logic</strong></td>
                  <td>Custom prompt builder</td>
                  <td>Evidence-only prompts and strict JSON schema enforcement</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="section">
          <h3>04. Engineering Flow</h3>
          <div className="flow-container">
            <div className="flow-step">
              <h4>Query Expansion</h4>
              <p>
                `queryExpander.ts` builds multiple variants of the user's query, including location and
                recent session terms, to improve retrieval recall.
              </p>
            </div>
            <div className="flow-step">
              <h4>Multi-Source Retrieval</h4>
              <p>
                `retrieval.ts` fetches documents from PubMed, OpenAlex, and ClinicalTrials in parallel,
                then dedupes by title to avoid repetition.
              </p>
            </div>
            <div className="flow-step">
              <h4>Reranking</h4>
              <p>
                `rerank.ts` scores documents by semantic relevance, keyword overlap, recency, and source credibility.
              </p>
            </div>
            <div className="flow-step">
              <h4>LLM Inference</h4>
              <p>
                `prompt.ts` assembles evidence snippets and session history, then the LLM returns structured JSON.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>05. API Reference</h3>
          <div className="api-grid">
            <div className="api-card">
              <div className="api-header">
                <span className="method post">POST</span>
                <code className="endpoint">/api/research</code>
              </div>
              <p className="api-desc">Execute a research search with session-aware follow-up capability.</p>
              <div className="api-details">
                <div className="detail-row">
                  <span className="label">Payload</span>
                  <span className="value">{`{ sessionId?, patientName?, disease, query, location? }`}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Returns</span>
                  <span className="value">ranked answer, retrieval stats, sessionId, warnings</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>06. Constraints & Optimization</h3>
          <div className="specs-grid">
            <div className="spec-card">
              <span>Cache-first</span>
              <p>Reduces repeated retrieval traffic by reusing recent query result sets.</p>
            </div>
            <div className="spec-card">
              <span>Session context</span>
              <p>Stores recent turns so follow-up questions remain coherent.</p>
            </div>
            <div className="spec-card">
              <span>Strict JSON output</span>
              <p>Guardrails in the prompt and parser prevent malformed LLM responses.</p>
            </div>
            <div className="spec-card">
              <span>Fallback resilience</span>
              <p>Ollama primary path with Hugging Face fallback preserves uptime.</p>
            </div>
          </div>
        </section>

        <section className="section security-section">
          <h3>07. Security & Privacy</h3>
          <div className="security-box">
            <div className="security-content">
              <p>
                The system is designed to keep clinical research queries isolated per session. MongoDB stores
                session turns and cache entries without exposing unrelated user data.
              </p>
              <p>
                By centralizing prompt construction on the backend, the app can enforce evidence-only reasoning
                and prevent the LLM from hallucinating unsupported claims.
              </p>
            </div>
          </div>
        </section>
      </section>
    );
  }

  async function handleChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chatInput.trim()) return;
    setLoading(true);
    setError(null);
    const userMessage = chatInput.trim();
    setChatHistory((prev) => [...prev, { role: "user", text: userMessage }]);
    try {
      const res = await fetch(`${apiBaseUrl}/api/research`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionId || undefined, patientName, disease, query: userMessage, location }),
      });
      const data = (await res.json()) as ApiResponse & { error?: string };
      if (!res.ok) throw new Error(data.error || "Request failed");
      setResponse(data);
      setSessionId(data.sessionId);
      setChatHistory((prev) => [
        ...prev,
        { role: "assistant", text: buildAssistantText(data) },
      ]);
      setChatInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="layout">
      <section className="panel">
        <h1>Curalink AI Medical Research Assistant</h1>

        <div className="view-tabs">
          <button className={view === "chat" ? "active" : ""} type="button" onClick={() => setView("chat")}>Chat</button>
          <button className={view === "architecture" ? "active" : ""} type="button" onClick={() => setView("architecture")}>Architecture</button>
        </div>

        {view === "chat" ? (
          <div className="chat-shell">
            <div className="chat-settings">
              {editingSettings ? (
                <div className="settings-form">
                  <label>
                    Patient Name
                    <input value={patientName} onChange={(e) => setPatientName(e.target.value)} />
                  </label>
                  <label>
                    Disease
                    <input value={disease} onChange={(e) => setDisease(e.target.value)} />
                  </label>
                  <label>
                    Location
                    <input value={location} onChange={(e) => setLocation(e.target.value)} />
                  </label>
                  <div className="settings-actions">
                    <button type="button" onClick={() => setEditingSettings(false)}>
                      Save
                    </button>
                    <button type="button" onClick={() => setEditingSettings(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <strong>Patient:</strong> {patientName}
                  </div>
                  <div>
                    <strong>Disease:</strong> {disease}
                  </div>
                  <div>
                    <strong>Location:</strong> {location || "Unknown"}
                  </div>
                  <div className="chat-edit">
                    <button type="button" onClick={() => setEditingSettings(true)}>
                      Edit settings
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="chat-main">
              <section className="chat-history-panel">
                <div className="chat-log">
                  {chatHistory.length === 0 ? (
                    <p className="muted">Type your first question to start the chat.</p>
                  ) : (
                    chatHistory.map((message, index) => (
                      <div key={index} className={`chat-message ${message.role}`}>
                        <strong>{message.role === "user" ? "You" : "Assistant"}</strong>
                        <p>{message.text}</p>
                      </div>
                    ))
                  )}

                  {loading ? (
                    <div className="chat-message assistant loading">
                      <div className="loading-bar">
                        <span />
                      </div>
                      <p>AI is thinking...</p>
                    </div>
                  ) : null}
                </div>
              </section>
              <form onSubmit={handleChatSubmit} className="chat-input-form">
                <textarea
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  rows={4}
                  placeholder="Ask your next question..."
                  required
                />
                <div className="chat-input-actions">
                  <button type="submit" disabled={loading}>
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <ArchitecturePage />
        )}

        <p className="muted">
          Session: <code>{sessionId || "new session"}</code>
        </p>
        {error ? <p className="error">{error}</p> : null}
      </section>


      {response ? (
        <section className="panel">
          <h2>Pipeline Telemetry</h2>
          <p>Cache hit: {String(response.cacheHit)}</p>
          <p>Expanded queries: {response.expandedQueries.join(" | ")}</p>
          <p>Total candidates: {response.retrieval.totalCandidates}</p>
          <p>Source counts: {sourceCountText}</p>
          <p>Latency: {response.timings.elapsedMs}ms</p>

          <h2>Condition Overview</h2>
          <p>{response.answer.conditionOverview}</p>

          <h2>Research Insights</h2>
          {response.answer.researchInsights.map((insight) => (
            <article key={insight.sourceId} className="card">
              <h3>{insight.title}</h3>
              <p>{insight.summary}</p>
              <p>
                <strong>Key finding:</strong> {insight.keyFinding}
              </p>
              <p>
                <strong>Source ID:</strong> {insight.sourceId}
              </p>
            </article>
          ))}

          <h2>Clinical Trials</h2>
          {response.answer.clinicalTrials.length === 0 ? <p>No trial matches in top-ranked results.</p> : null}
          {response.answer.clinicalTrials.map((trial) => (
            <article key={trial.sourceId} className="card">
              <h3>{trial.title}</h3>
              <p>Status: {trial.recruitingStatus}</p>
              <p>Eligibility: {trial.eligibilityCriteria}</p>
              <p>Location: {trial.location}</p>
              <p>Contact: {trial.contactInformation}</p>
            </article>
          ))}

          <h2>Sources</h2>
          {response.answer.sources.map((source) => (
            <article key={source.sourceId} className="card">
              <h3>{source.title}</h3>
              <p>
                {source.platform} {source.year ? `(${source.year})` : ""} | {source.authors.join(", ")}
              </p>
              <p>{source.supportingSnippet}</p>
              {source.url ? (
                <a href={source.url} target="_blank" rel="noreferrer">
                  Open source
                </a>
              ) : null}
            </article>
          ))}

          <h2>Follow-ups</h2>
          <ul>
            {response.answer.followUpSuggestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="muted">{response.answer.safetyDisclaimer}</p>
        </section>
      ) : null}
    </main>
  );
}

export default App;
