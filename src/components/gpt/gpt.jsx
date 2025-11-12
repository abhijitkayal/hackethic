import React, { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, MessageCircle, Shield, User } from "lucide-react";

const demoResponses = (prompt) => {
  const lower = prompt.toLowerCase();
  if (lower.includes("course")) {
    return "We suggest Beginner OSINT (₹1,299) or Offensive Services cohort (₹4,499) based on your goals.";
  }
  if (lower.includes("price")) {
    return "Pricing (INR): Quick starter ₹1,299 · PenTest sprint ₹79,999 · Incident retainers ₹49,999.";
  }
  if (lower.includes("services")) {
    return "We ship incident response, penetration testing and security consulting with guaranteed SLAs.";
  }
  return "This is a prototype agent. Ask about courses, pricing, or services to explore more.";
};

const AiAgent = () => {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "Bot",
      text: "Hi! I am the Hackethics assistant. Ask about courses, pricing, tooling or support.",
    },
  ]);
  const chatBoxRef = useRef(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleChat = (event) => {
    event.preventDefault();
    if (!chatInput.trim()) return;

    const message = chatInput.trim();
    setChatMessages((prev) => [...prev, { from: "You", text: message }]);
    setChatInput("");

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { from: "Bot", text: demoResponses(message) },
      ]);
    }, 500);
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[15%] h-48 w-48 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[14%] top-[55%] h-48 w-48 rounded-full bg-blue-600/20 blur-[160px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="space-y-3">
            <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              AI assistant
            </Badge>
            <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
              Ask the Hackethics agent
            </h1>
            <p className="text-base text-slate-400">
              Prototype chat to explore courses, services and OSINT tooling. Responses are scripted for demo purposes.
            </p>
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel h-[520px] max-h-[520px] overflow-hidden"
          >
            <div
              ref={chatBoxRef}
              className="relative h-[420px] overflow-y-auto px-6 py-6"
            >
              <div className="absolute inset-0 -z-10 dot-grid opacity-30" />
              <div className="space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={`${msg.from}-${idx}`}
                    className={`flex ${msg.from === "You" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`flex max-w-sm items-start gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm shadow-sm backdrop-blur-xl ${
                        msg.from === "You"
                          ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-slate-50"
                          : "bg-white/5 text-slate-200"
                      }`}
                    >
                      <div className="mt-1 flex size-7 items-center justify-center rounded-full bg-white/10 text-cyan-200">
                        {msg.from === "You" ? <User className="size-4" /> : <Bot className="size-4" />}
                      </div>
                      <p>{msg.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form
              onSubmit={handleChat}
              className="border-t border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about courses, pricing, OSINT tools..."
                  className="flex-1 border-white/15 bg-slate-900/80 text-slate-100"
                />
                <Button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500">
                  <MessageCircle className="size-4" />
                  Send
                </Button>
              </div>
            </form>
          </Motion.div>
        </div>

        <Motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel h-fit space-y-5"
        >
          <div className="px-6">
            <h2 className="text-xl font-semibold text-slate-100">
              What can I ask?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Try prompts around curriculum, retainer pricing or available tooling.
            </p>
          </div>
          <div className="space-y-4 px-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-semibold text-slate-100">Sample prompts</p>
              <ul className="mt-2 space-y-1 text-slate-400">
                <li>• “Which course is best for threat analysts?”</li>
                <li>• “What does monthly incident response cost?”</li>
                <li>• “Do you include OSINT tooling with retainers?”</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-semibold text-slate-100">Notes</p>
              <p className="mt-2 text-slate-400">
                This assistant is a static demo. For production, integrate your preferred LLM endpoint and guardrails.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 px-6 py-4 text-sm text-slate-200">
            <Shield className="size-4 text-cyan-200" />
            <span>Conversations are not stored. Prototype only.</span>
          </div>
        </Motion.aside>
      </div>
    </section>
  );
};

export default AiAgent;
