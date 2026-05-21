import { useState } from "react";
import Icon from "@/components/ui/icon";

const PRODUCTS = [
  {
    id: 1,
    name: "Galaxy Butter",
    price: "$12",
    tag: "BEST SELLER",
    tagColor: "bg-[#ff2d78]",
    color: "from-purple-500 via-pink-500 to-indigo-500",
    emoji: "🌌",
  },
  {
    id: 2,
    name: "Toxic Crunch",
    price: "$10",
    tag: "NEW",
    tagColor: "bg-[#39ff14]",
    color: "from-lime-400 via-green-400 to-emerald-500",
    emoji: "☢️",
  },
  {
    id: 3,
    name: "Electric Cloud",
    price: "$14",
    tag: "LIMITED",
    tagColor: "bg-[#ffe600]",
    color: "from-cyan-400 via-blue-400 to-sky-500",
    emoji: "⚡",
  },
  {
    id: 4,
    name: "Lava Rush",
    price: "$11",
    tag: "HOT",
    tagColor: "bg-[#ff6b00]",
    color: "from-orange-500 via-red-500 to-pink-600",
    emoji: "🔥",
  },
];

const GALLERY = [
  { emoji: "🫧", label: "Cloud Slime", color: "from-sky-300 to-blue-500" },
  { emoji: "✨", label: "Glitter Slime", color: "from-yellow-300 to-pink-500" },
  { emoji: "🌈", label: "Rainbow", color: "from-red-400 via-yellow-300 to-blue-400" },
  { emoji: "🍬", label: "Candy Foam", color: "from-pink-400 to-purple-500" },
  { emoji: "💎", label: "Crystal Clear", color: "from-cyan-300 to-teal-500" },
  { emoji: "🌙", label: "Midnight", color: "from-indigo-600 to-purple-900" },
];

const SLIME_TYPES = ["Butter Slime", "Cloud Slime", "Glitter Slime", "Clear Slime", "Foam Slime", "Crunchy Slime"];
const COLORS = ["Hot Pink", "Electric Blue", "Lime Green", "Neon Orange", "Purple", "Yellow", "Red", "Teal"];
const SCENTS = ["Strawberry", "Blueberry", "Vanilla", "Mango", "Unscented", "Cotton Candy"];
const ADD_ONS = ["Glitter", "Foam Beads", "Charms", "Fishbowl Beads", "Confetti", "Sequins"];

export default function Index() {
  const [activeSection, setActiveSection] = useState("shop");
  const [form, setForm] = useState({
    slimeType: "",
    color: "",
    scent: "",
    addOns: [] as string[],
    size: "medium",
    name: "",
    email: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleAddOn = (item: string) => {
    setForm((f) => ({
      ...f,
      addOns: f.addOns.includes(item) ? f.addOns.filter((a) => a !== item) : [...f.addOns, item],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen font-body" style={{ background: "var(--bg-dark)" }}>
      <style>{`
        :root {
          --neon-pink: #ff2d78;
          --neon-green: #39ff14;
          --neon-blue: #00d4ff;
          --neon-yellow: #ffe600;
          --neon-orange: #ff6b00;
          --neon-purple: #bf00ff;
          --bg-dark: #0a0a0f;
          --bg-card: #12121a;
          --bg-card2: #1a1a28;
          --text-main: #f0f0ff;
          --text-muted: #8888aa;
        }
        .neon-text-pink { color: var(--neon-pink); text-shadow: 0 0 20px var(--neon-pink), 0 0 60px var(--neon-pink); }
        .neon-text-green { color: var(--neon-green); text-shadow: 0 0 20px var(--neon-green); }
        .neon-text-blue { color: var(--neon-blue); text-shadow: 0 0 20px var(--neon-blue); }
        .neon-text-yellow { color: var(--neon-yellow); text-shadow: 0 0 20px var(--neon-yellow); }
        .blob-bg {
          background: radial-gradient(ellipse at 20% 50%, #ff2d7822 0%, transparent 60%),
                      radial-gradient(ellipse at 80% 20%, #00d4ff22 0%, transparent 60%),
                      radial-gradient(ellipse at 60% 80%, #bf00ff22 0%, transparent 60%),
                      #0a0a0f;
        }
        .slime-card {
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease;
        }
        .slime-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 60px #ff2d7844;
        }
        .pill-btn {
          transition: all 0.2s ease;
        }
        .pill-btn:hover {
          transform: scale(1.05);
        }
        .pill-btn.selected {
          background: var(--neon-pink);
          color: #000;
          box-shadow: 0 0 16px var(--neon-pink);
          border-color: var(--neon-pink);
        }
        .addon-btn {
          transition: all 0.2s ease;
        }
        .addon-btn:hover { transform: scale(1.05); }
        .addon-btn.selected {
          background: var(--neon-green);
          color: #000;
          box-shadow: 0 0 12px var(--neon-green);
          border-color: var(--neon-green);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px #ff2d7866; }
          50% { box-shadow: 0 0 50px #ff2d78aa, 0 0 80px #ff2d7844; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .cta-btn { animation: pulse-glow 2s ease-in-out infinite; }
        .shimmer-text {
          background: linear-gradient(90deg, #ff2d78, #00d4ff, #39ff14, #ffe600, #ff2d78);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4" style={{ background: "#0a0a0fcc", backdropFilter: "blur(16px)", borderBottom: "1px solid #ff2d7833" }}>
        <button onClick={() => scrollTo("shop")} className="font-display text-2xl shimmer-text cursor-pointer">
          SQUISHALISH
        </button>
        <div className="flex items-center gap-6">
          {["shop", "gallery", "about", "custom"].map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              className="font-body font-bold text-sm uppercase tracking-widest transition-all duration-200 hover:scale-110"
              style={{ color: activeSection === s ? "var(--neon-pink)" : "var(--text-muted)" }}
            >
              {s === "custom" ? "Custom" : s}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="blob-bg min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
        <div className="float-anim mb-6 text-8xl">🫧</div>
        <h1 className="font-display text-7xl md:text-9xl mb-4 leading-none" style={{ color: "var(--text-main)" }}>
          SQUISH<span className="neon-text-pink">A</span>LISH
        </h1>
        <p className="font-body font-extrabold text-xl md:text-2xl mb-3 shimmer-text">
          THE MOST SATISFYING SLIMES ON EARTH
        </p>
        <p className="text-base mb-10 max-w-md" style={{ color: "var(--text-muted)" }}>
          Handmade neon slimes, custom orders, and textures that go way too hard. Built for those who squeeze differently. 🤌
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => scrollTo("shop")}
            className="cta-btn font-display text-xl px-10 py-4 rounded-full uppercase tracking-wider"
            style={{ background: "var(--neon-pink)", color: "#000", fontWeight: 900 }}
          >
            Shop Now
          </button>
          <button
            onClick={() => scrollTo("custom")}
            className="font-display text-xl px-10 py-4 rounded-full uppercase tracking-wider transition-all duration-200 hover:scale-105"
            style={{ border: "2px solid var(--neon-green)", color: "var(--neon-green)", background: "transparent" }}
          >
            Custom Order
          </button>
        </div>
        <div className="mt-16 relative">
          <div className="absolute inset-0 rounded-3xl blur-2xl opacity-40" style={{ background: "linear-gradient(135deg, var(--neon-pink), var(--neon-blue))" }} />
          <img
            src="https://cdn.ezst.app/projects/479c8e7b-116b-437c-b875-ac5a1048d12e/files/f77739b1-f7f7-48db-974c-98fb2094ca74.jpg"
            alt="Neon slime"
            className="relative rounded-3xl w-full max-w-2xl object-cover"
            style={{ height: 340, objectPosition: "center" }}
          />
        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-body font-extrabold text-sm uppercase tracking-widest mb-2 neon-text-green">— our drops —</p>
          <h2 className="font-display text-6xl md:text-7xl" style={{ color: "var(--text-main)" }}>
            SLIME <span className="neon-text-pink">SHOP</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              className="slime-card rounded-2xl overflow-hidden cursor-pointer"
              style={{ background: "var(--bg-card)", border: "1px solid #ffffff11" }}
            >
              <div className={`h-48 bg-gradient-to-br ${p.color} flex items-center justify-center text-6xl relative`}>
                <span>{p.emoji}</span>
                <span className={`absolute top-3 right-3 ${p.tagColor} text-black font-extrabold text-xs px-3 py-1 rounded-full`}>
                  {p.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl mb-1" style={{ color: "var(--text-main)" }}>{p.name}</h3>
                <p className="font-body font-extrabold text-lg mb-4 neon-text-pink">{p.price}</p>
                <button
                  className="w-full py-2 rounded-full font-body font-extrabold text-sm uppercase tracking-wider transition-all duration-200 hover:scale-105"
                  style={{ background: "#ffffff11", color: "var(--text-main)", border: "1px solid #ffffff22" }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 px-6" style={{ background: "var(--bg-card2)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body font-extrabold text-sm uppercase tracking-widest mb-2 neon-text-blue">— look at all that squish —</p>
            <h2 className="font-display text-6xl md:text-7xl" style={{ color: "var(--text-main)" }}>
              SLIME <span className="neon-text-blue">GALLERY</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {GALLERY.map((g, i) => (
              <div
                key={i}
                className="slime-card rounded-2xl overflow-hidden cursor-pointer aspect-square flex flex-col items-center justify-center"
                style={{ background: "var(--bg-card)" }}
              >
                <div className={`w-full h-full bg-gradient-to-br ${g.color} flex flex-col items-center justify-center gap-3`}>
                  <span className="text-5xl">{g.emoji}</span>
                  <span className="font-display text-xl text-white drop-shadow-lg">{g.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl overflow-hidden">
            <img
              src="https://cdn.ezst.app/projects/479c8e7b-116b-437c-b875-ac5a1048d12e/files/60716107-a99c-44f9-ba33-69205aa48cd3.jpg"
              alt="Slime collection"
              className="w-full object-cover"
              style={{ height: 360 }}
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-body font-extrabold text-sm uppercase tracking-widest mb-2 neon-text-pink">— our story —</p>
            <h2 className="font-display text-6xl md:text-7xl mb-6" style={{ color: "var(--text-main)" }}>
              ABOUT <span className="neon-text-green">US</span>
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              SQUISHALISH started in a kitchen, with a bowl, some glue, and a dream of making the most satisfying slimes that people just couldn't put down.
            </p>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              Every batch is handmade, tested rigorously for that perfect stretch and squish, and shipped with love. We're obsessed so you don't have to be. (But you will be.)
            </p>
            <div className="flex gap-8 flex-wrap">
              {[["500+", "Slimes Made"], ["100%", "Handmade"], ["5⭐", "Reviews"]].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-4xl neon-text-pink">{num}</p>
                  <p className="font-body font-semibold text-sm" style={{ color: "var(--text-muted)" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-30" style={{ background: "linear-gradient(135deg, var(--neon-purple), var(--neon-pink))" }} />
            <img
              src="https://cdn.ezst.app/projects/479c8e7b-116b-437c-b875-ac5a1048d12e/files/93bbdf8b-4730-421e-8ad1-6376cf948cc0.jpg"
              alt="Slime stretching"
              className="relative rounded-3xl w-full object-cover"
              style={{ height: 420 }}
            />
          </div>
        </div>
      </section>

      {/* CUSTOM ORDER */}
      <section id="custom" className="py-24 px-6" style={{ background: "var(--bg-card2)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-body font-extrabold text-sm uppercase tracking-widest mb-2 neon-text-yellow">— make it yours —</p>
            <h2 className="font-display text-6xl md:text-7xl mb-4" style={{ color: "var(--text-main)" }}>
              CUSTOM <span className="neon-text-yellow">ORDER</span>
            </h2>
            <p style={{ color: "var(--text-muted)" }}>Build your perfect slime, ingredient by ingredient.</p>
          </div>

          {submitted ? (
            <div className="text-center py-16 rounded-3xl" style={{ background: "var(--bg-card)", border: "2px solid var(--neon-green)", boxShadow: "0 0 40px #39ff1433" }}>
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="font-display text-4xl mb-2 neon-text-green">Order Received!</h3>
              <p style={{ color: "var(--text-muted)" }}>We'll reach out soon to confirm your custom slime.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 font-body font-extrabold text-sm uppercase tracking-wider px-8 py-3 rounded-full transition-all hover:scale-105"
                style={{ background: "var(--neon-green)", color: "#000" }}
              >
                Order Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-3xl p-8 space-y-8" style={{ background: "var(--bg-card)", border: "1px solid #ffffff11" }}>

              <div>
                <label className="font-display text-2xl block mb-3" style={{ color: "var(--text-main)" }}>1. Pick your slime type</label>
                <div className="flex flex-wrap gap-2">
                  {SLIME_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, slimeType: t }))}
                      className={`pill-btn font-body font-bold text-sm px-4 py-2 rounded-full border ${form.slimeType === t ? "selected" : ""}`}
                      style={form.slimeType !== t ? { border: "1px solid #ffffff33", color: "var(--text-muted)", background: "transparent" } : {}}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-display text-2xl block mb-3" style={{ color: "var(--text-main)" }}>2. Choose a color</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setForm((f) => ({ ...f, color: c }))}
                      className={`pill-btn font-body font-bold text-sm px-4 py-2 rounded-full border ${form.color === c ? "selected" : ""}`}
                      style={form.color !== c ? { border: "1px solid #ffffff33", color: "var(--text-muted)", background: "transparent" } : {}}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-display text-2xl block mb-3" style={{ color: "var(--text-main)" }}>3. Pick a scent</label>
                <div className="flex flex-wrap gap-2">
                  {SCENTS.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setForm((f) => ({ ...f, scent: s }))}
                      className={`pill-btn font-body font-bold text-sm px-4 py-2 rounded-full border ${form.scent === s ? "selected" : ""}`}
                      style={form.scent !== s ? { border: "1px solid #ffffff33", color: "var(--text-muted)", background: "transparent" } : {}}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-display text-2xl block mb-3" style={{ color: "var(--text-main)" }}>
                  4. Add-ons <span className="text-base font-body" style={{ color: "var(--text-muted)" }}>(pick any)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {ADD_ONS.map((a) => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => toggleAddOn(a)}
                      className={`addon-btn font-body font-bold text-sm px-4 py-2 rounded-full border ${form.addOns.includes(a) ? "selected" : ""}`}
                      style={!form.addOns.includes(a) ? { border: "1px solid #ffffff33", color: "var(--text-muted)", background: "transparent" } : {}}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-display text-2xl block mb-3" style={{ color: "var(--text-main)" }}>5. Size</label>
                <div className="flex gap-3 flex-wrap">
                  {[["small", "Small (4oz) — $10"], ["medium", "Medium (8oz) — $16"], ["large", "Large (16oz) — $28"]].map(([val, label]) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => setForm((f) => ({ ...f, size: val }))}
                      className={`pill-btn font-body font-semibold text-sm px-4 py-2 rounded-full border flex-1 ${form.size === val ? "selected" : ""}`}
                      style={form.size !== val ? { border: "1px solid #ffffff33", color: "var(--text-muted)", background: "transparent" } : {}}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-body font-bold text-sm block mb-2 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Slime Lover"
                    className="w-full rounded-xl px-4 py-3 font-body text-sm outline-none"
                    style={{ background: "#0a0a0f", border: "1px solid #ffffff22", color: "var(--text-main)" }}
                    required
                  />
                </div>
                <div>
                  <label className="font-body font-bold text-sm block mb-2 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@squishy.com"
                    className="w-full rounded-xl px-4 py-3 font-body text-sm outline-none"
                    style={{ background: "#0a0a0f", border: "1px solid #ffffff22", color: "var(--text-main)" }}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="font-body font-bold text-sm block mb-2 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Special Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Any extra wishes? Surprise us!"
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 font-body text-sm outline-none resize-none"
                  style={{ background: "#0a0a0f", border: "1px solid #ffffff22", color: "var(--text-main)" }}
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-2xl font-display text-2xl uppercase tracking-wider transition-all duration-200 hover:scale-105"
                style={{ background: "linear-gradient(135deg, var(--neon-pink), var(--neon-purple))", color: "#fff", boxShadow: "0 0 30px #ff2d7855" }}
              >
                🫧 Place Custom Order
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 text-center" style={{ borderTop: "1px solid #ffffff11" }}>
        <p className="font-display text-3xl shimmer-text mb-2">SQUISHALISH</p>
        <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>Handmade slimes that hit different. 🫧</p>
        <div className="flex justify-center gap-6 mt-4">
          {["Instagram", "TikTok", "Email Us"].map((link) => (
            <button key={link} className="font-body font-bold text-sm uppercase tracking-wider transition-all hover:scale-110" style={{ color: "var(--text-muted)" }}>
              {link}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
