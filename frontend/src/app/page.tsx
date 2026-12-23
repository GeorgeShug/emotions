"use client";

import { useState } from "react";

const emotions = [
  { name: "Alegria", icon: "😊", color: "#d5ac50", count: 12 },
  { name: "Tristeza", icon: "😔", color: "#7894c5", count: 5 },
  { name: "Raiva", icon: "😠", color: "#c97b73", count: 3 },
  { name: "Entusiasmo", icon: "✨", color: "#a48ac9", count: 8 },
  { name: "Calma", icon: "😌", color: "#79ae9f", count: 6 },
];

function SummaryCard({
  label, value, detail,
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <article className="summary-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [counts, setCounts] = useState(emotions.map(e => e.count));
  const [message, setMessage] = useState("");

  const total = counts.reduce((a, b) => a + b, 0);
  const predominant = emotions[counts.indexOf(Math.max(...counts))];
  const added = total - 34;

  function registerEmotion() {
    if (selected === null) return;
    setCounts(previous =>
      previous.map((count, index) =>
        index === selected ? count + 1 : count
      )
    );
    setMessage(
      `${emotions[selected].name} registrada com intensidade ${intensity}/10 nesta demonstração.`
    );
  }

  return (
    <div className="portal-shell">

      <main id="inicio" className="workspace">
        <header className="portal-header">
          <a href="#inicio" className="portal-brand">emotions</a>
          <nav aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#registro">Registrar emoção</a>
            <a href="#dashboard">Meu panorama</a>
            <a href="#sobre">Sobre</a>
          </nav>
        </header>

        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">AUTOCONHECIMENTO</p>
            <h1>O que você sente importa.</h1>
            <p>
              Um espaço para reconhecer suas emoções,
              refletir e compreender melhor sua jornada.
            </p>
            <a className="primary-button" href="#registro">
              Registrar meu momento
            </a>
          </div>
          <div className="hero-art" aria-hidden="true" />
        </section>

        <section id="registro" className="panel">
          <h2>Como você se sente agora?</h2>
          <p className="muted">
            Escolha a fotografia que melhor representa o que você está sentindo neste momento.
          </p>

          <fieldset className="emotion-fieldset">
            <legend className="sr-only">Escolha uma emoção</legend>
            <div className="emotion-grid">
              {emotions.map((emotion, index) => (
                <label
                  key={emotion.name}
                  className={`emotion-option ${selected === index ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="emotion"
                    checked={selected === index}
                    onChange={() => setSelected(index)}
                  />
                  <span className="emotion-portrait" aria-hidden="true" />
                  {emotion.name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="intensity-label">
            <label htmlFor="intensity">Quanto você está sentindo essa emoção? Arraste o marcador.</label>
            <strong>{intensity}/10</strong>
          </div>

          <input
            id="intensity"
            className="intensity"
            type="range"
            min={0}
            max={10}
            value={intensity}
            onChange={e => setIntensity(Number(e.target.value))}
          />

          <div className="range-labels">
            <span>Leve</span>
            <span>Intensa</span>
          </div>

          <button className="primary-button" onClick={registerEmotion} disabled={selected === null}>
            Registrar como me sinto
          </button>

          <p className="status" role="status">{message}</p>
          {added > 0 && (
            <a href="#dashboard" className="result-button">
              Ver meu panorama emocional →
            </a>
          )}
        </section>

        <section id="dashboard" className="dashboard premium-dashboard">

          <header className="premium-nav">
            <a href="#inicio" className="premium-brand">emotions</a>
            <nav aria-label="Navegação do panorama">
              <a href="#inicio">Início</a>
              <a href="#registro">Registrar emoção</a>
              <a href="#dashboard" aria-current="location">Meu panorama</a>
              <a href="#sobre">Sobre</a>
            </nav>
          </header>

          <div className="premium-heading">
            <h2>Meu panorama emocional</h2>
            <p>Dados demonstrativos e registros da sessão atual.</p>
          </div>

          <article className="premium-banner">
            <div>
              <h3>Um momento<br />para se ouvir.</h3>
              <a href="#registro">Registrar emoção →</a>
            </div>
          </article>

          <div className="premium-grid">
            <article className="premium-distribution">
              <p className="sr-only">{total} registros no total.</p>
              <div
                className="emotion-ring"
                aria-hidden="true"
                style={{
                  background: `conic-gradient(${emotions.map((emotion, index) => {
                    const start = counts.slice(0, index)
                      .reduce((sum, count) => sum + count, 0) / total * 100;
                    const end = start + counts[index] / total * 100;
                    return `${emotion.color} ${start}% ${end}%`;
                  }).join(", ")})`
                }}
              >
                <div className="emotion-ring-center">
                  <strong>{total}</strong>
                  <span>Registros</span>
                </div>
              </div>

              <div className="premium-legend" aria-hidden="true">
                {emotions.map((emotion, index) => (
                  <div key={emotion.name}>
                    <span style={{ backgroundColor: emotion.color }} />
                    <span>{emotion.name}</span>
                    <strong>{counts[index]}</strong>
                  </div>
                ))}
              </div>
            </article>

            <div className="premium-insights">
              <div className="summary-grid premium-metrics">
                <SummaryCard
                  label="Mais frequente"
                  value={predominant.name}
                  detail="Nos registros"
                />
                <SummaryCard
                  label="Novos registros"
                  value={added}
                  detail="Nesta sessão"
                />
              </div>

              <article className="premium-emotions">
                {emotions.map((emotion, index) => (
                  <div className="premium-emotion" key={emotion.name}>
                    <span className="emotion-thumb" aria-hidden="true" />
                    <div className="premium-emotion-info">
                      <div className="premium-emotion-label">
                        <span>{emotion.name}</span>
                        <strong>{counts[index]}</strong>
                      </div>
                      <div className="premium-track" aria-hidden="true">
                        <div style={{
                          width: `${counts[index] / total * 100}%`,
                          backgroundColor: emotion.color
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </article>
            </div>
          </div>
        </section>

        <footer id="sobre" className="project-footer">
          <strong>EMOTIONS — desde 2024</strong>
          <p>
            Ferramenta educativa de reflexão.
            Não realiza diagnósticos nem substitui acompanhamento profissional.
            Os registros desta demonstração não são armazenados permanentemente.
          </p>
        </footer>
      </main>
    </div>
  );
}
