import React, { useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ShieldAlert,
  Sparkles,
  BadgeCheck,
  CreditCard,
  BookOpen,
} from "lucide-react";
import CyberScene from "./cyber-scene";
import TeamEmulator from "../team/team-emulator";

const Hero = () => {
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const [dialogMode, setDialogMode] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState({
    title: "",
    price: 0,
  });
  const [form, setForm] = useState({ name: "", email: "", coupon: "" });
  const [couponMsg, setCouponMsg] = useState("");

  const coupons = useMemo(
    () => ({
      SAVE10: 0.1,
      STUDENT20: 0.2,
    }),
    []
  );

  const finalPrice = useMemo(() => {
    if (!selectedCourse.price) return 0;
    const code = form.coupon.trim().toUpperCase();
    const discount = coupons[code] || 0;
    if (discount > 0) {
      setCouponMsg(`${discount * 100}% discount applied!`);
    } else if (code) {
      setCouponMsg("Invalid coupon code");
    } else {
      setCouponMsg("");
    }
    return Math.round(selectedCourse.price * (1 - discount));
  }, [form.coupon, selectedCourse, coupons]);

  const handleProtectedClick = (action) => {
    if (!isSignedIn) {
      alert("Please login first to continue.");
      return;
    }
    action();
  };

  const openFeature = () => navigate("/features");
  const openCourses = () => navigate("/courses");

  const openEnroll = (title, price) => {
    setSelectedCourse({ title, price });
    setForm({ name: "", email: "", coupon: "" });
    setDialogMode("enroll");
  };

  const openPreview = (title) => {
    setSelectedCourse({ title, price: 0 });
    setDialogMode("preview");
  };

  const closeDialog = () => {
    setDialogMode(null);
    setCouponMsg("");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const confirmEnrollment = () => {
    alert("Go to the course section to finalise your enrollment.");
    closeDialog();
  };

  const highlights = [
    {
      icon: ShieldAlert,
      title: "Ethical-first curriculum",
      subtitle: "Practical, responsible playbooks",
    },
    {
      icon: Sparkles,
      title: "Realtime cyber ranges",
      subtitle: "Hands-on, guided challenges",
    },
    {
      icon: BadgeCheck,
      title: "Mentor feedback loops",
      subtitle: "Weekly portfolio checkpoints",
    },
  ];

  const quickBundles = [
    {
      title: "Quick starter bundle",
      subtitle: "Beginner-focused",
      price: 1299,
      cta: () => openEnroll("Beginner OSINT Course", 1299),
    },
    {
      title: "Executive briefings",
      subtitle: "30 min remote advisory",
      price: 2499,
      cta: () => openPreview("Executive OSINT Briefing"),
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden py-10 sm:py-14 lg:py-16"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[160px]" />
        <div className="absolute left-[10%] top-[45%] h-40 w-40 rounded-full bg-indigo-500/30 blur-[100px]" />
        <div className="absolute right-[6%] top-[20%] h-48 w-48 rounded-full bg-sky-500/20 blur-[120px]" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 lg:flex-row lg:items-center lg:justify-between">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl space-y-8"
        >
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyber-cyan font-mono uppercase text-xs tracking-wider px-4 py-2 shadow-cyber-cyan">
            <span className="inline-block mr-2">◉</span>
            Elite Training Protocol • Authorized Personnel Only
          </Badge>
          <div className="space-y-6">
            <Motion.h1
              className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-7xl font-orbitron leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 neon-cyan">
                MASTER CYBER
              </span>
              <span className="block mt-2">
                WARFARE & OSINT
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl mt-4 text-slate-400 font-rajdhani font-normal">
                With Immersive 3D Combat Labs
              </span>
            </Motion.h1>
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="space-y-3"
            >
              <p className="text-lg leading-relaxed text-slate-300 sm:text-xl font-rajdhani">
                Build <span className="text-cyan-400 font-bold">repeatable investigation protocols</span>, guided by elite mentors and AI-powered copilots. 
              </p>
              <p className="text-base text-slate-400 font-mono">
                <span className="text-green-400">└──╼</span> Content synced with live threat intelligence
                <br />
                <span className="text-green-400">└──╼</span> Real-world attack simulations
                <br />
                <span className="text-green-400">└──╼</span> Prices in <strong className="text-cyan-200">INR (₹)</strong>
              </p>
            </Motion.div>
          </div>

          <Motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <Button
              size="lg"
              className="cyber-border rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-8 py-6 text-base text-white font-orbitron font-bold uppercase tracking-wider shadow-cyber-cyan hover:shadow-cyber-purple transition-all hover:scale-105"
              onClick={() => handleProtectedClick(openCourses)}
            >
              <BookOpen className="size-5" />
              INITIATE TRAINING
              <span className="ml-2 text-xs font-mono">→</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg border-2 border-cyan-500/50 bg-slate-900/80 px-8 py-6 text-base text-cyan-300 font-orbitron font-bold uppercase tracking-wider hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-100 transition-all hover:shadow-cyber-cyan"
              onClick={() => handleProtectedClick(openFeature)}
            >
              INTELLIGENCE SERVICES
              <ArrowRight className="size-5" />
            </Button>
          </Motion.div>

          <Motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            {highlights.map(({ icon, title, subtitle }, idx) => (
              <Motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden rounded-lg border border-cyan-500/20 bg-slate-900/60 p-6 transition-all hover:border-cyan-500/60 hover:bg-slate-800/80 hover:shadow-cyber-cyan cyber-border"
              >
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-500/0 via-purple-500/0 to-blue-500/0 transition-all group-hover:from-cyan-500/20 group-hover:via-purple-500/10 group-hover:to-blue-500/20" />
                <div className="absolute top-2 right-2 text-xs font-mono text-cyan-500/30 group-hover:text-cyan-400/50">
                  [{String(idx + 1).padStart(2, '0')}]
                </div>
                {React.createElement(icon, {
                  className: "size-6 text-cyan-400 group-hover:text-cyan-300 transition-colors",
                })}
                <h3 className="mt-4 text-base font-bold text-slate-100 font-orbitron uppercase tracking-wide">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 font-rajdhani">{subtitle}</p>
                <div className="mt-3 h-1 w-12 bg-gradient-to-r from-cyan-500 to-transparent rounded-full" />
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative flex w-full max-w-lg flex-col gap-6"
        >
          <div className="absolute inset-x-0 bottom-[-12%] -z-10 h-44 rounded-full bg-gradient-to-t from-cyan-500/30 via-purple-600/20 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border-2 border-cyber-cyan/30 bg-slate-900/40 backdrop-blur-xl shadow-cyber-cyan cyber-border">
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-slate-900 to-transparent z-10 flex items-center px-4 gap-2">
              <div className="size-2 rounded-full bg-red-500 animate-pulse" />
              <div className="size-2 rounded-full bg-yellow-500" />
              <div className="size-2 rounded-full bg-green-500 animate-pulse" />
              <span className="ml-4 text-xs font-mono text-cyan-400">cyber_defense_simulator.exe</span>
            </div>
            <CyberScene />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent z-10 flex items-center px-4">
              <span className="text-xs font-mono text-green-400 animate-pulse">SYSTEM ONLINE</span>
              <span className="ml-auto text-xs font-mono text-cyan-400">██████ 100%</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {quickBundles.map((bundle, idx) => (
              <Motion.div
                key={bundle.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="flex h-full flex-col justify-between rounded-lg border-2 border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 shadow-lg hover:shadow-cyber-cyan transition-all cyber-border group"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 font-mono text-xs">
                      {bundle.subtitle}
                    </Badge>
                    <span className="text-xs font-mono text-slate-600">[{String(idx + 1).padStart(2, '0')}]</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 font-orbitron uppercase">
                    {bundle.title}
                  </h3>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-cyan-300 neon-cyan font-orbitron">
                      ₹{bundle.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">per course</span>
                  </div>
                  <Button
                    size="sm"
                    className="w-full rounded-md bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:from-cyan-600 hover:to-purple-700 transition-all font-orbitron group-hover:shadow-cyber-cyan"
                    onClick={bundle.cta}
                  >
                    <CreditCard className="size-4" />
                    DEPLOY NOW
                    <span className="ml-1 font-mono">»</span>
                  </Button>
                </div>
              </Motion.div>
            ))}
          </div>

          <Motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="rounded-lg border border-cyan-500/30 bg-slate-900/60 p-5 text-sm backdrop-blur-xl cyber-border hover:shadow-cyber-cyan transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <ShieldAlert className="size-5 text-cyan-400 animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="text-slate-300 font-rajdhani">
                  <span className="font-bold text-cyan-400 font-mono">[PROTOCOL]</span> How to conduct ethical OSINT operations — guidelines & best practices.
                </p>
                <button
                  onClick={() => navigate("/osinttool")}
                  className="mt-2 inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200 font-mono text-xs uppercase tracking-wider"
                >
                  <span>ACCESS DOCUMENTATION</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>

      {/* Team Emulator Section */}
      <Motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mx-auto mt-24 w-full max-w-7xl px-6"
      >
        <div className="mb-8 text-center">
          <Badge className="mb-4 border border-cyan-400/40 bg-cyan-500/10 text-cyber-cyan font-mono uppercase text-xs tracking-wider px-4 py-2">
            <span className="inline-block mr-2">◉</span>
            Elite Operator Team
          </Badge>
          <h2 className="text-3xl font-bold text-white font-orbitron sm:text-4xl lg:text-5xl">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Elite Squad</span>
          </h2>
          <p className="mt-4 text-slate-400 font-rajdhani text-lg max-w-2xl mx-auto">
            Click on any operator to view their profile, expertise, and security clearance level
          </p>
        </div>
        <TeamEmulator />
      </Motion.div>

      <Dialog open={Boolean(dialogMode)} onOpenChange={(open) => !open && closeDialog()}>
        {dialogMode === "enroll" && (
          <DialogContent className="border border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-2xl sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">
                Enroll — {selectedCourse.title}
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                Secure your seat and unlock the full course workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Course price</span>
                  <span className="text-base font-semibold text-cyan-300">
                    ₹{selectedCourse.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Apply coupons before checkout to adjust totals.
                </div>
              </div>
              <div className="grid gap-3">
                <label className="text-sm font-medium text-slate-200">
                  Your name
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
                    placeholder="Enter your full name"
                  />
                </label>
                <label className="text-sm font-medium text-slate-200">
                  Email
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
                    placeholder="name@company.com"
                  />
                </label>
                <label className="text-sm font-medium text-slate-200">
                  Coupon (optional)
                  <input
                    name="coupon"
                    value={form.coupon}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
                    placeholder="SAVE10"
                  />
                </label>
                {couponMsg && (
                  <span className="text-xs font-medium text-cyan-200">
                    {couponMsg}
                  </span>
                )}
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Final price</span>
                  <span className="text-lg font-semibold text-cyan-300">
                    ₹{finalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button
                variant="outline"
                className="rounded-full border-white/20 text-slate-200 hover:bg-white/10"
                onClick={closeDialog}
              >
                Cancel
              </Button>
              <Button
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                onClick={confirmEnrollment}
              >
                Confirm & Pay
              </Button>
            </DialogFooter>
          </DialogContent>
        )}

        {dialogMode === "preview" && (
          <DialogContent className="border border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-2xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">
                Preview — {selectedCourse.title}
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                Explore a snapshot of the learning path, including key focus
                areas and pacing.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm text-slate-300">
              <p>
                This preview covers the weekly breakdown, including milestones,
                labs and recap sessions. Expect live mentor drop-ins and async
                walkthroughs.
              </p>
              <ul className="space-y-2 rounded-xl border border-white/10 bg-slate-900/60 p-4">
                <li className="flex items-center gap-2 text-slate-200">
                  <span className="size-2 rounded-full bg-cyan-400" />
                  Week 1 — Intro, ethics & investigation posture
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <span className="size-2 rounded-full bg-cyan-400" />
                  Week 2 — Toolchains, datasources, automation
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <span className="size-2 rounded-full bg-cyan-400" />
                  Week 3 — Live casework, adversary emulation
                </li>
                <li className="flex items-center gap-2 text-slate-200">
                  <span className="size-2 rounded-full bg-cyan-400" />
                  Week 4 — Capstone, reporting, certification
                </li>
              </ul>
              <p className="text-xs text-slate-500">
                Complete access is unlocked instantly after enrollment. Your
                workspace persists for 90 days post-course.
              </p>
            </div>
            <DialogFooter>
              <Button
                className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                onClick={() => {
                  closeDialog();
                  handleProtectedClick(openCourses);
                }}
              >
                Go to courses
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Hero;
