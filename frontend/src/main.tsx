import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    fetch("/health")
      .then((r) => (r.ok ? "api ok" : `error ${r.status}`))
      .then(setStatus)
      .catch(() => setStatus("api offline"));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 520, margin: "4rem auto", padding: "0 1rem" }}>
      <h1>TinyPDF</h1>
      <p>Backend status: {status}</p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
