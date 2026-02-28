import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, ArrowUpDown, ChevronDown, TrendingUp, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070f] text-white overflow-hidden">

      {/* ── NAVBAR ─────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{
          background: "rgba(5, 7, 15, 0.8)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="white" strokeWidth="2" />
            <path d="M1 14h26" stroke="white" strokeWidth="2" />
            <path d="M1 14 Q14 22 27 14" stroke="white" strokeWidth="2" fill="none" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">horizn</span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Features", "Market", "FAQs"].map((link, i) => (
            <a
              key={link}
              href="#"
              className={`text-sm transition-colors ${
                i === 0
                  ? "text-white border-b border-white pb-0.5"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white text-sm rounded-full px-5"
          >
            Pricing
          </Button>
          <Button
            size="sm"
            className="bg-violet-600 hover:bg-violet-500 text-white text-sm rounded-full px-5 shadow-lg shadow-violet-900/40"
          >
            Get started
          </Button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section className="relative grid-bg min-h-screen flex flex-col items-center justify-center pt-20 pb-0">
        {/* Purple glow */}
        <div className="glow-purple absolute inset-0 pointer-events-none" />

        {/* Beta badge */}
        <Badge className="mb-8 gap-1.5 bg-white/10 text-white/80 border border-white/15 rounded-full px-4 py-1.5 text-xs font-normal hover:bg-white/10">
          <Sparkles size={11} className="text-violet-400" />
          Blockchain-powered · Now in beta
        </Badge>

        {/* Headline */}
        <h1 className="text-center text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight max-w-4xl px-4">
          Clarity Across Every
          <br />
          <span className="text-white/90">Block in the Chain.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-center text-white/45 text-base md:text-lg max-w-xl px-6 leading-relaxed">
          horizn makes decentralized finance effortless. Track, swap, and manage
          your digital assets with institutional-grade precision.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-5">
          <Button
            size="lg"
            className="bg-violet-600 hover:bg-violet-500 text-white rounded-full px-8 h-12 shadow-xl shadow-violet-900/50 gap-2 font-medium"
          >
            Get started for free
            <ArrowRight size={16} />
          </Button>

          {/* Social proof */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                { color: "#f97316", letter: "A" },
                { color: "#a855f7", letter: "K" },
                { color: "#22d3ee", letter: "M" },
              ].map(({ color, letter }, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#05070f] flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: color }}
                >
                  {letter}
                </div>
              ))}
            </div>
            <p className="text-white/50 text-sm leading-snug">
              Trusted by <span className="text-white/80">+20K</span> holders
              <br />
              worldwide.
            </p>
          </div>
        </div>

        {/* ── FEATURE CARDS ──────────────────────────────────────────── */}
        <div className="relative w-full max-w-6xl mx-auto mt-24 px-6 pb-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Card 1 – Portfolio Tracker */}
            <div className="card-dark rounded-2xl p-6 flex flex-col gap-4 float-card">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/80">
                  Portfolio Tracker
                </span>
                <TrendingUp size={16} className="text-violet-400" />
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                Real-time P&amp;L across all chains. Never miss a market move.
              </p>

              {/* Mini bar chart */}
              <div className="flex items-end gap-1 h-14 mt-1">
                {[30, 50, 40, 70, 55, 80, 65, 90, 75, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background:
                        i >= 7
                          ? "rgba(139,92,246,0.85)"
                          : "rgba(255,255,255,0.08)",
                    }}
                  />
                ))}
              </div>

              <div className="flex gap-2 mt-1">
                <button className="flex-1 text-xs py-1.5 rounded-lg border border-white/10 text-white/60 hover:bg-white/5 transition-colors">
                  All Assets
                </button>
                <button className="flex-1 text-xs py-1.5 rounded-lg border border-white/10 text-white/60 hover:bg-white/5 transition-colors">
                  Export CSV
                </button>
              </div>
            </div>

            {/* Card 2 – Token Swap */}
            <div className="card-dark rounded-2xl p-6 flex flex-col gap-4 float-card-delayed">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/80">
                  Token Swap
                </span>
                <ArrowUpDown size={16} className="text-violet-400" />
              </div>

              {/* From */}
              <div className="token-row flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-[10px] font-bold">
                    E
                  </div>
                  <span className="text-white font-medium text-sm">1.000</span>
                </div>
                <div className="flex items-center gap-1 text-white/50 text-sm">
                  ETH <ChevronDown size={14} />
                </div>
              </div>

              {/* Swap icon */}
              <div className="flex justify-center -my-1">
                <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/60">
                  <ArrowUpDown size={14} className="text-white" />
                </div>
              </div>

              {/* To */}
              <div className="token-row flex items-center justify-between px-4 py-3 -mt-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-[10px] font-bold">
                    B
                  </div>
                  <span className="text-white font-medium text-sm">0.0381</span>
                </div>
                <div className="flex items-center gap-1 text-white/50 text-sm">
                  BTC <ChevronDown size={14} />
                </div>
              </div>

              <button className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors mt-1">
                Swap Tokens
              </button>
            </div>

            {/* Card 3 – Wallet Overview */}
            <div className="card-dark rounded-2xl p-6 flex flex-col gap-4 float-card">
              <div className="flex items-center justify-between">
                <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="13" stroke="white" strokeWidth="1.8" strokeOpacity="0.7" />
                  <path d="M1 14h26" stroke="white" strokeWidth="1.8" strokeOpacity="0.7" />
                  <path d="M1 14 Q14 22 27 14" stroke="white" strokeWidth="1.8" strokeOpacity="0.7" fill="none" />
                </svg>
                <button className="text-xs px-3 py-1.5 rounded-full border border-white/15 text-white/60 hover:bg-white/5 transition-colors">
                  Show Balance
                </button>
              </div>

              {/* Card art */}
              <div
                className="rounded-xl p-4 mt-1"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(139,92,246,0.25) 0%, rgba(59,130,246,0.15) 100%)",
                  border: "1px solid rgba(139,92,246,0.25)",
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Shield size={16} className="text-violet-400" />
                  <Zap size={16} className="text-white/30" />
                </div>
                <p className="text-white/50 text-xs mb-1">My Wallet</p>
                <p className="text-white font-mono text-sm tracking-widest">
                  7x4F &nbsp; A3d9 &nbsp; •••• &nbsp; c091
                </p>
              </div>

              {/* Stats */}
              <div className="flex gap-3 mt-1">
                <div className="flex-1 rounded-xl bg-white/5 px-3 py-2.5">
                  <p className="text-white/40 text-xs">Total Value</p>
                  <p className="text-white text-sm font-semibold mt-0.5">
                    $24,831
                  </p>
                </div>
                <div className="flex-1 rounded-xl bg-white/5 px-3 py-2.5">
                  <p className="text-white/40 text-xs">24h Change</p>
                  <p className="text-emerald-400 text-sm font-semibold mt-0.5">
                    +4.2%
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="text-center py-6 text-white/20 text-xs tracking-wide">
        © 2026 horizn · Decentralized finance for everyone
      </footer>
    </div>
  );
}
