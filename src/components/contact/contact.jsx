import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MailCheck, MessageSquare } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-[12%] h-40 w-40 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[10%] top-[55%] h-48 w-48 rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-10 px-6 text-center">
        <div className="space-y-4">
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
            Drop us a signal
          </Badge>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
            Let’s align on your next security milestone
          </h2>
          <p className="text-base text-slate-400 sm:text-lg">
            Share your context—we respond within 12 hours. For urgent incidents,
            use the hotline in your onboarding pack.
          </p>
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-cyan-500/10 backdrop-blur-xl"
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-3 text-slate-200">
              <div className="flex size-16 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-200">
                <MailCheck className="size-7" />
              </div>
              <h3 className="text-xl font-semibold">Message received</h3>
              <p className="max-w-sm text-sm text-slate-400">
                Thanks {form.name || "there"}! Our engagement desk will reach
                out at <span className="text-cyan-200">{form.email}</span>{" "}
                within 12 hours.
              </p>
              <Button
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                onClick={() => {
                  setForm({ name: "", email: "", message: "" });
                  setSubmitted(false);
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 text-left"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-200">
                  Full name
                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="mt-1 border-white/10 bg-slate-900/80 text-slate-100"
                  />
                </label>
                <label className="text-sm font-medium text-slate-200">
                  Work email
                  <Input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    className="mt-1 border-white/10 bg-slate-900/80 text-slate-100"
                  />
                </label>
              </div>
              <label className="text-sm font-medium text-slate-200">
                How can we help?
                <Textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a short brief, current tooling, timelines, or expectations."
                  rows={5}
                  required
                  className="mt-1 border-white/10 bg-slate-900/80 text-slate-100"
                />
              </label>
              <Button
                type="submit"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-5 text-base text-white shadow-lg shadow-cyan-500/30 transition hover:from-cyan-400 hover:to-blue-500"
              >
                <MessageSquare className="size-5" />
                Send message
              </Button>
            </form>
          )}
        </Motion.div>
      </div>
    </section>
  );
};

export default Contact;
