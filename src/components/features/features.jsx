import React, { useEffect, useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShieldHalf, AlarmClock, Send } from "lucide-react";
import { API_BASE_URL } from "@/config";

const services = [
  {
    name: "Incident Response — Rapid",
    description: "24/7 crisis response, containment and forensic triage.",
    price: 49999,
    sla: "90-minute kickoff · 2 analysts",
    outcome: [
      "Runbook-driven containment",
      "Forensic snapshot & evidence prep",
      "Executive comms support",
    ],
  },
  {
    name: "Penetration Testing",
    description:
      "Full-stack assessments with remediation pairing & retest cycles.",
    price: 79999,
    sla: "15-day window · blended team",
    outcome: [
      "Threat model aligned scoping",
      "Daily progress pulse reports",
      "Verified fixes & retesting",
    ],
  },
  {
    name: "Security Consulting",
    description:
      "Strategic advisory, program design and secure build pipelines.",
    price: 99999,
    sla: "Monthly retainers · custom squads",
    outcome: [
      "Zero-trust & detection roadmaps",
      "Tabletop exercises & playbooks",
      "Board-ready reporting layers",
    ],
  },
];

const QuoteModal = () => {
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [activeService, setActiveService] = useState(services[0]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    msg: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openDialog = (service) => {
    setActiveService(service);
    setForm({ name: "", email: "", msg: "" });
    setSubmitted(false);
    setDialogOpen(true);
    setError("");
  };

  const sendQuote = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (!validateEmail(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");

    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: activeService.price, currency: "INR" }),
      });
      const order = await res.json();

      if (!order.id) {
        alert("Failed to create order");
        return;
      }

      const options = {
        key: "rzp_test_RL5AnT6meWeDmw",
        amount: order.amount,
        currency: order.currency,
        name: "Hackethics138",
        description: activeService.name,
        order_id: order.id,
        prefill: {
          name: form.name,
          email: form.email,
        },
        handler: async function (response) {
          const quoteData = {
            name: form.name,
            email: form.email,
            service: activeService.name,
            message: form.msg,
            amount: activeService.price,
            paymentId: response.razorpay_payment_id,
          };

          try {
            const saveRes = await fetch(`${API_BASE_URL}/save-quote`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(quoteData),
            });

            if (saveRes.ok) {
              setSubmitted(true);
            } else {
              alert("Payment success but saving details failed.");
            }
          } catch (error) {
            console.error("Save error:", error);
            alert("Payment succeeded but failed to persist data.");
          }
        },
        theme: { color: "#38bdf8" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Unable to start payment due to a server issue.");
    }
  };

  const serviceCards = useMemo(
    () =>
      services.map((service, index) => (
        <Motion.div
          key={service.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
        >
          <div>
            <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              {service.sla}
            </Badge>
            <h3 className="mt-4 text-xl font-semibold text-slate-100">
              {service.name}
            </h3>
            <p className="mt-2 text-sm text-slate-400">{service.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {service.outcome.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 size-1.5 rounded-full bg-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-2xl font-semibold text-cyan-300">
              ₹{service.price.toLocaleString("en-IN")}
            </span>
            <Button
              className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500"
              onClick={() =>
                isSignedIn ? openDialog(service) : navigate("/login")
              }
            >
              Request quote
            </Button>
          </div>
        </Motion.div>
      )),
    [isSignedIn, navigate]
  );

  if (loading) {
    return (
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                className="h-64 animate-pulse rounded-3xl bg-slate-800/80"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-[18%] h-48 w-48 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[10%] top-[50%] h-56 w-56 rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              Response-ready squads
            </Badge>
            <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
              Cyber services with live coverage SLAs
            </h2>
            <p className="max-w-2xl text-base text-slate-400">
              Modular retainers built for founders, CISOs and teams needing
              immediate runway. Every engagement ships with reporting, playbooks
              and post-mortem workshops.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <AlarmClock className="size-4 text-cyan-300" />
            <span>Align pricing, lock SLA, go live in under 48 hours</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {serviceCards}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">
              Request quote — {activeService.name}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              Secure your slot, share context, and our response desk will
              contact you within 30 minutes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span>Estimated retainer</span>
                <span className="text-base font-semibold text-cyan-300">
                  ₹{activeService.price.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Amount collected here reserves your first sprint and covers
                onboarding. Custom scopes follow in final SOW.
              </p>
            </div>

            {!submitted ? (
              <div className="grid gap-3">
                <label className="text-sm font-medium text-slate-200">
                  Contact name
                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="mt-1 border-white/10 bg-slate-900/80 text-slate-100"
                  />
                </label>
                <label className="text-sm font-medium text-slate-200">
                  Work email
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className="mt-1 border-white/10 bg-slate-900/80 text-slate-100"
                  />
                </label>
                <label className="text-sm font-medium text-slate-200">
                  Context (optional)
                  <Textarea
                    name="msg"
                    value={form.msg}
                    onChange={handleInputChange}
                    placeholder="Share scope, urgency, platform details..."
                    className="mt-1 min-h-[120px] border-white/10 bg-slate-900/80 text-slate-100"
                  />
                </label>
                {error && (
                  <p className="text-xs font-medium text-rose-300">{error}</p>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 text-sm text-cyan-100">
                <p>
                  Thanks <span className="font-semibold">{form.name}</span>.
                  Your payment is confirmed. Our engagement desk will align
                  scope and onboarding logistics over email (
                  <span className="font-semibold">{form.email}</span>) within 30
                  minutes.
                </p>
              </div>
            )}
          </div>
          <DialogFooter className="pt-4">
            {!submitted ? (
              <>
                <Button
                  variant="outline"
                  className="rounded-full border-white/20 text-slate-200 hover:bg-white/10"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                  onClick={sendQuote}
                >
                  <Send className="size-4" />
                  Pay & confirm
                </Button>
              </>
            ) : (
              <Button
                className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                onClick={() => {
                  setDialogOpen(false);
                  setSubmitted(false);
                }}
              >
                Close
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default QuoteModal;