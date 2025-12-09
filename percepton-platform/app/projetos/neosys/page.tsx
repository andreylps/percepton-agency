"use client";

import React, { useState, useEffect } from "react";

// --- DADOS MOCKADOS (Futuramente virão da API Python) ---

const METRICS = [
  {
    label: "Produção Diária",
    value: "45 Items",
    change: "+12%",
    desc: "Artifacts Generated",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    label: "Quality Gate",
    value: "98.5%",
    change: "+0.4%",
    desc: "Tests Passed",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    label: "API Latency",
    value: "42ms",
    change: "-5ms",
    desc: "Response Time",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    label: "Agent Uptime",
    value: "100%",
    change: "0%",
    desc: "System Health",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
];

const AGENTS_DETAILED = [
  {
    id: "scrum",
    name: "Scrum Master",
    action: "Revisando Backlog da Sprint 25",
    load: 45, // % de uso
    status: "working",
  },
  {
    id: "dev",
    name: "Tech Lead Agent",
    action: "Refatorando módulo de Auth",
    load: 89,
    status: "working",
  },
  {
    id: "qa",
    name: "QA Auditor",
    action: "Aguardando commit para análise",
    load: 5,
    status: "idle",
  },
  {
    id: "doc",
    name: "Doc Writer",
    action: "Gerando PDF de Especificação",
    load: 60,
    status: "working",
  },
];

export default function NeosysPage() {
  const [logs, setLogs] = useState<string[]>([
    "[14:30:05] SYSTEM: Conexão segura estabelecida com Neo4j.",
    "[14:30:08] SCRUM: Sprint Planning iniciada automaticamente.",
    "[14:30:15] WATCHER: Monitorando repositório GIT por alterações...",
  ]);

  // Efeito "Matrix" simples para adicionar logs fictícios e dar vida à tela
  useEffect(() => {
    const interval = setInterval(() => {
      const actions = [
        "[INFO] API Gateway recebeu requisição POST /analyze",
        "[DB] Neo4j salvou novo nó de Conhecimento (ID: 8492)",
        "[AGENT] QA Auditor iniciou varredura de segurança",
        "[METRIC] Uso de CPU estável em 34%",
      ];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const time = new Date().toLocaleTimeString();
      setLogs((prev) => [`[${time}] ${randomAction}`, ...prev].slice(0, 12));
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0b1120] px-6 pb-10 pt-24 font-sans text-slate-200">
      {/* =========================================================================
          CABEÇALHO DA SALA DE COMANDO
      ========================================================================= */}
      <header className="mx-auto mb-8 flex max-w-[1600px] items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              NOESYS
            </span>{" "}
            Control Room
          </h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            Sistema Operacional • Monitoramento em Tempo Real
          </p>
        </div>

        {/* 👇 O NOVO BOTÃO DE ENTRADA NA FÁBRICA 👇 */}
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center gap-3 overflow-hidden rounded-xl bg-indigo-600 px-8 py-4 font-bold text-white shadow-2xl shadow-indigo-500/40 ring-1 ring-white/20 transition-all hover:scale-105 hover:bg-indigo-500"
        >
          {/* Efeito de brilho no fundo do botão */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-[shimmer_2s_infinite]" />

          <span className="text-2xl">🏭</span>
          <div className="flex flex-col items-start leading-none">
            <span className="text-xs font-medium uppercase tracking-wider text-indigo-200">
              Acessar
            </span>
            <span className="text-lg">Entrar na Fábrica</span>
          </div>
        </a>
      </header>

      <main className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 lg:grid-cols-4">
        {/* =========================================================================
            LINHA 1: KPIs (INDICADORES DE ALTO NÍVEL) - Ocupa toda a largura
        ========================================================================= */}
        <div className="col-span-1 grid grid-cols-1 gap-6 md:grid-cols-4 lg:col-span-4">
          {METRICS.map((m, idx) => (
            <div
              key={idx}
              className={`rounded-xl border ${m.border} ${m.bg} p-6 backdrop-blur-sm transition-all hover:border-opacity-50`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm font-medium uppercase tracking-wider ${m.color}`}
                >
                  {m.label}
                </p>
                <span className="text-xs text-white/50">{m.change}</span>
              </div>
              <p className="mt-2 text-3xl font-bold text-white">{m.value}</p>
              <p className="mt-1 text-xs text-slate-400">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* =========================================================================
            COLUNA ESQUERDA: STATUS DETALHADO DOS AGENTES
        ========================================================================= */}
        <div className="col-span-1 space-y-6 lg:col-span-3">
          {/* Grid de Agentes */}
          <div className="rounded-2xl border border-white/10 bg-[#0f172a]/80 p-6 backdrop-blur-md">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-white">
              🤖 Atividade dos Agentes
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {AGENTS_DETAILED.map((agent) => (
                <div
                  key={agent.id}
                  className="group relative overflow-hidden rounded-lg border border-white/5 bg-white/5 p-4 transition-all hover:border-white/20"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg font-bold
                        ${
                          agent.status === "working"
                            ? "bg-blue-600/20 text-blue-400"
                            : "bg-slate-700/30 text-slate-500"
                        }`}
                      >
                        {agent.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{agent.name}</h3>
                        <p className="text-xs uppercase text-slate-400">
                          {agent.status}
                        </p>
                      </div>
                    </div>
                    {/* Indicador de Carga */}
                    <div className="text-right">
                      <span className="text-xs text-slate-400">Load</span>
                      <p
                        className={`text-sm font-bold ${
                          agent.load > 80 ? "text-red-400" : "text-emerald-400"
                        }`}
                      >
                        {agent.load}%
                      </p>
                    </div>
                  </div>

                  {/* Barra de Progresso / Ação Atual */}
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs text-slate-300">
                      <span>{agent.action}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/50">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          agent.status === "working"
                            ? "animate-pulse bg-blue-500"
                            : "bg-slate-600"
                        }`}
                        style={{ width: `${agent.load}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Área de Gráficos (Placeholder visual para futuro) */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex h-40 items-center justify-center rounded-2xl border border-white/10 bg-[#0f172a]/50 p-6 text-sm text-slate-500">
              [Gráfico de Velocidade da Sprint]
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl border border-white/10 bg-[#0f172a]/50 p-6 text-sm text-slate-500">
              [Gráfico de Cobertura de Testes]
            </div>
          </div>
        </div>

        {/* =========================================================================
            COLUNA DIREITA: TERMINAL "LIVE" E NOTIFICAÇÕES
        ========================================================================= */}
        <div className="col-span-1 flex flex-col gap-6">
          {/* Terminal */}
          <div className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-black p-5 shadow-inner">
            <h2 className="mb-4 border-b border-white/10 pb-2 font-mono text-sm font-bold uppercase tracking-widest text-slate-400">
              &gt; System Logs
            </h2>
            <div className="relative flex-1 overflow-hidden">
              <div className="scrollbar-thin scrollbar-thumb-white/10 absolute inset-0 space-y-3 overflow-y-auto pr-2">
                {logs.map((log, i) => (
                  <div
                    key={i}
                    className="break-words border-l-2 border-transparent pl-2 font-mono text-xs text-emerald-500/80 transition-colors hover:border-emerald-500"
                  >
                    {log}
                  </div>
                ))}
              </div>
              {/* Fade out no final para efeito estético */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black to-transparent" />
            </div>
          </div>

          {/* Status Rápido */}
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-red-400">
              ⚠️ Alertas Críticos
            </h3>
            <p className="text-xs text-slate-300">
              Nenhuma anomalia detectada nas últimas 24 horas. O sistema opera
              dentro dos parâmetros nominais.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
