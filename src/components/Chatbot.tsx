"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

const INTREBARI_RO = [
  { cuvinte: ["phishing", "e-mail", "mesaj", "link"], raspuns: "Phishing este o încercare de fraudă prin e-mail, SMS sau siteuri false. Nu dați clic pe linkuri necunoscute." },
  { cuvinte: ["vishing", "telefon", "apel"], raspuns: "Vishing este phishing prin telefon. Banca nu cere niciodată parole sau coduri telefonic." },
  { cuvinte: ["sigur", "protejez", "prevenție"], raspuns: "Verificați expeditorul, tastați adresa site-ului direct, activați 2FA, nu partajați coduri OTP." },
  { cuvinte: ["salut", "bună", "hello"], raspuns: "Bună ziua! Sunt asistentul virtual Eloquence Security. Cum vă pot ajuta?" },
];

const INTREBARI_EN = [
  { cuvinte: ["phishing", "email", "message", "link"], raspuns: "Phishing is a fraud attempt via email, SMS or fake websites. Do not click on unknown links." },
  { cuvinte: ["vishing", "phone", "call"], raspuns: "Vishing is phishing by phone. A bank never asks for passwords or codes by phone." },
  { cuvinte: ["safe", "protect", "prevention"], raspuns: "Check the sender, type the website address directly, enable 2FA, never share OTP codes." },
  { cuvinte: ["hello", "hi", "hey"], raspuns: "Hello! I am the Eloquence Security virtual assistant. How can I help you?" },
];

export default function Chatbot() {
  const [deschis, setDeschis] = useState(false);
  const [mesaje, setMesaje] = useState<Array<{ text: string; tip: "bot" | "user" }>>([
    { text: "Bună! Cum vă pot ajuta astăzi?", tip: "bot" },
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDeschis(true), 2000);
    return () => clearTimeout(t);
  }, []);

  function raspundeBot(text: string): string {
    const t = text.toLowerCase();
    const gasit = INTREBARI_RO.find((i) => i.cuvinte.some((c) => t.includes(c)));
    return gasit ? gasit.raspuns : "Nu sunt sigur că am înțeles. Încercați cu alte cuvinte.";
  }

  function trimite(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const nou = [...mesaje, { text: input, tip: "user" as const }];
    setMesaje(nou);
    setInput("");
    const raspuns = raspundeBot(input);
    setTimeout(() => setMesaje([...nou, { text: raspuns, tip: "bot" }]), 500);
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <button
        onClick={() => setDeschis(!deschis)}
        className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg hover:bg-accent-hover transition-colors"
        aria-label="Chatbot"
      >
        <MessageCircle className="w-5 h-5" />
      </button>

      {deschis && (
        <div className="mt-3 bg-card rounded-lg border border-border shadow-glass flex flex-col h-[320px] w-80">
          <div className="bg-accent px-4 py-3 rounded-t-lg text-white font-semibold flex justify-between items-center">
            <span>Asistent Eloquence</span>
            <button onClick={() => setDeschis(false)} className="text-xs hover:text-white/80" aria-label="Închide chat">
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {mesaje.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] p-2.5 rounded-lg ${
                  m.tip === "user"
                    ? "ml-auto bg-accent/10 text-text-primary"
                    : "mr-auto bg-bg text-text-secondary"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={trimite} className="border-t border-border p-3 flex gap-2">
            <input
              className="flex-1 px-3 py-2 rounded-md border border-border bg-bg text-text-primary text-sm placeholder-text-muted focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              placeholder="Scrieți întrebarea..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn-primary text-xs px-3">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
