import React, { useEffect, useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import axios from "axios";
import { jsPDF } from "jspdf";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ArrowRight, Download, Shield, Timer } from "lucide-react";
import Image from "./images.jpeg";
import python from "./python.jpeg";
import bugbounty from "./bugbounty.jpeg";
import { API_BASE_URL } from "@/config";

const courseCatalog = [
  {
    id: "blackhat",
    title: "Advanced Black Hat Hacking",
    price: 10299,
    original: 10999,
    duration: "6 months",
    level: "Advanced",
    thumbnail: Image,
    highlights: [
      "Hardware toolkit + curated lab images",
      "Live red-team simulations with mentors",
      "Verified certificate & job-ready portfolio",
    ],
  },
  {
    id: "web-hacking",
    title: "Website Hacking Course",
    price: 4499,
    duration: "2 months",
    level: "Intermediate",
    thumbnail: bugbounty,
    highlights: [
      "Hands-on OWASP Top 10 mitigation labs",
      "Weekly breakdowns of exploit -> fix",
      "Verified certificate + project review",
    ],
  },
  {
    id: "mern-stack",
    title: "MERN Stack for Cyber Engineers",
    price: 2999,
    original: 3499,
    duration: "14 weeks",
    level: "Beginner → Intermediate",
    thumbnail: python,
    highlights: [
      "Live coding clinics every Friday",
      "Deployable dashboards & API hardening",
      "Free hosting & certificate",
    ],
  },
];

  const syllabusData = {
    "Advanced Black Hat Hacking": [
      {
        week: "Module 1 — Foundations, Law & Ethics",
        details:
          "Cybersecurity fundamentals, legal frameworks, codes of conduct, scope-of-engagement, safe lab setup and how to work in authorized environments.",
      },
      {
        week: "Module 2 — Reconnaissance & OSINT (Defensive)",
        details:
          "Open-source intelligence for defenders, mapping attack surface, data privacy considerations and responsible handling of collected information.",
      },
      {
        week: "Module 3 — Web & Application Security (Assessment Mindset)",
        details:
          "OWASP Top 10 awareness, secure design principles, vulnerability identification vs exploitation, and guidance on secure remediation.",
      },
      {
        week: "Module 4 — Network & Wireless Security",
        details:
          "Network architecture review, secure configuration, Wi-Fi security concepts, detection of misconfigurations and defensive countermeasures.",
      },
      {
        week: "Module 5 — Payment Systems & Transaction Security",
        details:
          "Payment flow analysis, common weaknesses in integrations, fraud risk indicators, and how to ethically test payment systems in controlled environments.",
      },
      {
        week: "Module 6 — Mobile & Platform Security (Defensive)",
        details:
          "Mobile threat models, secure app configuration checks, data protection best practices, and safe testing practices for Android/iOS.",
      },
      {
        week: "Module 7 — Malware Analysis & Reverse Engineering (Intro, Defensive)",
        details:
          "High-level malware anatomy, safe sandboxing techniques, static vs dynamic analysis concepts focused on defense and detection, not creation.",
      },
      {
        week: "Module 8 — IoT, Embedded & Radio Awareness",
        details:
          "Risks in IoT/embedded systems, secure firmware practices, and awareness of radio/frequency-based attack surfaces (defensive posture only).",
      },
      {
        week: "Module 9 — Red Team Methodology & Threat Simulation",
        details:
          "Planning simulated engagements, risk assessment, reporting frameworks, and how to run controlled red-team style exercises ethically.",
      },
      {
        week: "Module 10 — Incident Response & Forensics",
        details:
          "Incident handling lifecycle, evidence preservation, basic forensic analysis, and lessons for improving organizational defenses.",
      },
      {
        week: "Module 11 — Responsible Disclosure & Bug Bounty Best Practices",
        details:
          "Coordinated disclosure process, preparing clear vulnerability reports, interacting with vendors, and bug bounty program etiquette.",
      },
      {
        week: "Module 12 — Awareness: Dark/Deep Web & Social Engineering (Risk Awareness)",
        details:
          "High-level awareness of marketplaces, privacy risks, and social engineering patterns with emphasis on detection and prevention.",
      },
    ],
  "Website Hacking Course": [
  {
    week: "Module 1 — Tools & Lab Setup",
    details:
        "Build an isolated testing environment (VMs, snapshots, local labs). Installation and verification of approved tooling (Metasploit, Nessus, Vega) for controlled exercises.",
  },
  {
    week: "Module 2 — Vulnerability Scanning (Nessus / ZAP)",
    details:
        "Scanner fundamentals, safe configuration, interpreting output, differentiating signal from noise, and emphasizing responsible scanning of authorized assets only.",
  },
  {
      week: "Module 3 — Web Proxies & Debugging",
    details:
        "Hands-on coverage of intercept proxies (OWASP ZAP), request tampering for defensive analysis, common misconfigurations, and secure debugging techniques.",
  },
  {
    week: "Module 4 — SQL Injection: Concepts & Detection",
    details:
        "Why SQLi occurs, detection patterns, safe proof-of-concept strategies, and developer guidance for parameterized queries & ORM best practices.",
  },
  {
    week: "Module 5 — Admin Panel Security & Access Control",
    details:
        "Assessing admin panels, applying least privilege, IP restrictions, MFA, and running safe validation tests for access controls.",
  },
  {
      week: "Module 6 — Credential & Session Hardening",
    details:
        "Password storage fundamentals, credential theft indicators, safe rotation practice, and secure session management approaches.",
  },
  {
      week: "Module 7 — Advanced Query Issues",
    details:
        "Identifying risky query design, preventing injection, input validation patterns, and remediation narratives for development teams.",
  },
  {
    week: "Module 8 — CSRF Awareness & Defenses",
    details:
        "Understanding CSRF threat models, defensive controls (tokens, same-site cookies), and secure-by-default patterns.",
  },
  {
      week: "Module 9 — Reconnaissance for Defenders",
    details:
        "Asset inventory, subdomain monitoring, safe reconnaissance, and how to prioritize findings for remediation.",
  },
  {
      week: "Module 10 — Automated Discovery Tooling",
    details:
        "Overview of enumerators (knockpy-style), ethical usage guidelines, rate-limiting considerations, and asset verification.",
  },
  {
      week: "Module 11 — File Inclusion Risks & Mitigations",
    details:
        "Identifying LFI/RFI patterns, secure path handling, allow-listing, and logging strategies to detect exploitation attempts.",
  },
  {
      week: "Module 12 — File Upload Hardening",
    details:
        "Safe file handling pipelines, content validation, sandboxing, and CI/CD guardrails to prevent remote code execution.",
  },
  {
      week: "Module 13 — Cross-Site Scripting (XSS) Mitigations",
    details:
        "Reflected, stored and DOM XSS detection, output encoding, Content Security Policy, and developer-focused fixes.",
  },
  {
      week: "Module 14 — Incident Response for Defacement",
    details:
        "Recognising defacement, logging strategies, rollback procedures, evidence capture and communication workflows.",
  },
  {
      week: "Module 15 — OWASP ZAP in CI/CD",
    details:
        "Integrating ZAP into pipelines, tuning rules, reporting critical issues and reducing false positives programmatically.",
  },
  {
      week: "Module 16 — Developer Proxies & Helpers",
    details:
        "Using browser tooling responsibly, payload analysis for remediation, and bridging the gap between offensive insight and defensive coding.",
  },
  {
      week: "Module 17 — Capstone Assessment & Report",
    details:
        "Complete a defensive assessment, produce a remediation roadmap, and deliver executive briefings tied to business impact.",
  },
],
  "MERN Stack for Cyber Engineers": [
  {
      week: "Module 1 — Web Development Fundamentals",
    details:
        "HTML5 semantics, CSS3 (Flexbox/Grid), responsive layouts, and JavaScript foundations. Mini project: responsive portfolio for security researchers.",
  },
  {
      week: "Module 2 — Modern JavaScript & Tooling",
    details:
        "ES6+, async/await, modules, fetch, error handling, linting, and testing. Exercise: API-powered threat feed dashboard.",
  },
  {
      week: "Module 3 — React Foundations",
    details:
        "Components, state, hooks, routing, data fetching, and state management patterns. Mini project: weather + threat overlay.",
  },
  {
      week: "Module 4 — Node.js & Express APIs",
    details:
        "REST design, auth (JWT), middleware, validation, file uploads, environment security, and logging. Project: user management with audit trails.",
  },
  {
      week: "Module 5 — MongoDB Integration",
    details:
        "Schema design, indexing, aggregation pipelines, secure queries, and data retention best practices. Project: intelligence storage API.",
  },
  {
      week: "Module 6 — Full MERN Integration",
    details:
        "Connecting React ↔ Express ↔ MongoDB, role-based access control, secure deployment (Vercel/Render/MongoDB Atlas), and observability.",
  },
  {
      week: "Module 7 — GitOps & Release Engineering",
    details:
        "Git/GitHub workflows, PR reviews, CI/CD pipelines, environment promotion strategies, and hardening of production releases.",
  },
  {
      week: "Capstone — Secure SaaS Portal",
    details:
        "End-to-end build of a secure SaaS dashboard with telemetry ingest, RBAC permissions, and automated compliance reporting.",
    },
  ],
};

const couponCodes = {
  SAVE10: 0.1,
  STUDENT20: 0.2,
};

const Courses = ({ userEmail }) => {
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const [dialogMode, setDialogMode] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(courseCatalog[0]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    mobile: "",
    coupon: "",
  });
  const [message, setMessage] = useState("");

  const couponCode = form.coupon.trim().toUpperCase();

  const discountRate = useMemo(() => {
    if (!selectedCourse.price) return 0;
    return couponCodes[couponCode] || 0;
  }, [couponCode, selectedCourse.price]);

  useEffect(() => {
    if (!selectedCourse.price) {
      setMessage("");
      return;
    }

    if (discountRate > 0) {
      setMessage(`${discountRate * 100}% discount applied`);
    } else if (couponCode) {
      setMessage("Invalid coupon code");
    } else {
      setMessage("");
    }
  }, [discountRate, couponCode, selectedCourse.price]);

  const finalPrice = useMemo(() => {
    if (!selectedCourse.price) return 0;
    return Math.round(selectedCourse.price * (1 - discountRate));
  }, [selectedCourse.price, discountRate]);

  const resetDialog = () => {
    setDialogMode(null);
    setForm({
      name: "",
      email: "",
      address: "",
      mobile: "",
      coupon: "",
    });
    setMessage("");
  };

  const openEnroll = (course) => {
    setSelectedCourse(course);
    setDialogMode("enroll");
  };

  const openPreview = (course) => {
    setSelectedCourse(course);
    setDialogMode("preview");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const loadRazorpay = (src) =>
    new Promise((resolve) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const startPayment = async () => {
    if (!form.email || !form.name) {
      alert("Please provide your name and email.");
      return;
    }

    if (userEmail && form.email !== userEmail) {
      alert("Please use the email associated with your account.");
      return;
    }

    const isSdkLoaded = await loadRazorpay(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!isSdkLoaded) {
      alert("Unable to load payment gateway. Check your connection.");
      return;
    }

    try {
      const { data: order } = await axios.post(`${API_BASE_URL}/order`, {
        amount: finalPrice,
        currency: "INR",
      });

      const rzp = new window.Razorpay({
        key: "rzp_test_RL5AnT6meWeDmw",
        amount: order.amount,
        currency: order.currency,
        name: "Hackethics138",
        description: selectedCourse.title,
        order_id: order.id,
        handler: async (response) => {
          await completeEnrollment(response);
        },
        prefill: {
          name: form.name,
          email: form.email,
        },
        notes: { course: selectedCourse.title },
        theme: { color: "#38bdf8" },
      });

      rzp.open();
    } catch (error) {
      console.error("Payment error", error);
      alert("Something went wrong while starting the payment.");
    }
  };

  const completeEnrollment = async (paymentResponse) => {
    const payload = {
      title: selectedCourse.title,
      name: form.name.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      mobile: form.mobile.trim(),
      price: selectedCourse.price,
      final: finalPrice,
      coupon: form.coupon.trim().toUpperCase() || null,
      paymentId: paymentResponse.razorpay_payment_id,
      date: new Date().toISOString(),
    };

    try {
      await axios.post(`${API_BASE_URL}/save-course`, payload);
      alert(`Payment successful — ₹${finalPrice}. Course added to dashboard.`);
      resetDialog();
    } catch (error) {
      console.error("Save error", error);
      alert("Payment succeeded but saving enrollment failed.");
    }
  };

  const generatePDF = (title) => {
    const syllabus = syllabusData[title] || [];
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Hackethics Academy", 16, 22);
    doc.setFontSize(14);
    doc.text(`${title} — Syllabus`, 16, 32);
    doc.setDrawColor(120);
    doc.line(16, 36, 196, 36);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    let y = 46;
    syllabus.forEach((item, index) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${index + 1}. ${item.week}`, 16, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(item.details, 178);
      doc.text(lines, 20, y);
      y += lines.length * 6 + 6;

      if (y >= 270) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save(`${title.replace(/\s+/g, "_")}_Syllabus.pdf`);
  };

  const courseTabs = [
    {
      label: "All",
      value: "all",
      filter: () => true,
    },
    {
      label: "Beginner Friendly",
      value: "beginner",
      filter: (course) => course.level?.toLowerCase().includes("beginner"),
    },
    {
      label: "Intermediate",
      value: "intermediate",
      filter: (course) =>
        course.level?.toLowerCase().includes("intermediate"),
    },
    {
      label: "Advanced",
      value: "advanced",
      filter: (course) => course.level?.toLowerCase().includes("advanced"),
    },
  ];

  return (
    <section id="courses" className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[15%] h-40 w-40 rounded-full bg-sky-500/20 blur-[120px]" />
        <div className="absolute right-[8%] top-[45%] h-52 w-52 rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              Structured paths with live mentorship
            </Badge>
            <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
              Courses & immersive pricing lounges
            </h2>
            <p className="max-w-2xl text-base text-slate-400">
              Secure pipelines from zero to practitioner. Choose a path, apply a
              coupon during checkout, and step into guided labs with unlockable
              toolchains.
            </p>
                  </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Shield className="size-4 text-cyan-300" />
            <span>PCI-compliant checkout · GST invoices available</span>
                </div>
        </div>

        <Tabs defaultValue="all" className="mt-12 space-y-10">
          <TabsList className="border border-white/10 bg-white/5 p-1">
            {courseTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="rounded-full px-4 py-2 text-sm text-slate-300 data-[state=active]:bg-slate-900 data-[state=active]:text-cyan-200"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {courseTabs.map((tab) => (
            <TabsContent value={tab.value} key={tab.value}>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {courseCatalog
                  .filter(tab.filter)
                  .map((course) => (
                    <Motion.article
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
                    >
                      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-500/0 via-cyan-500/0 to-blue-500/0 transition group-hover:from-cyan-500/10 group-hover:via-cyan-500/5 group-hover:to-blue-500/20" />
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="aspect-video w-full rounded-2xl object-cover object-center ring-1 ring-white/10"
                      />
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-semibold text-slate-100">
                            {course.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                            <Timer className="size-4 text-cyan-300" />
                            {course.duration}
                            <span className="text-slate-500">·</span>
                            {course.level}
                </div>
              </div>
                        <div className="text-right">
                          {course.original && (
                            <div className="text-xs text-slate-500 line-through">
                              ₹{course.original.toLocaleString("en-IN")}
            </div>
                          )}
                          <div className="text-lg font-semibold text-cyan-300">
                            ₹{course.price.toLocaleString("en-IN")}
                          </div>
                        </div>
        </div>

                      <ul className="mt-4 space-y-2 text-sm text-slate-300">
                        {course.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-left"
                          >
                            <span className="mt-1 size-1.5 rounded-full bg-cyan-400" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button
                          className="flex-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 hover:from-cyan-400 hover:to-blue-500"
                          onClick={() =>
                            isSignedIn
                              ? openEnroll(course)
                              : navigate("/login")
                          }
                        >
                          Enroll now
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 rounded-full border-white/20 text-cyan-200 hover:bg-white/10"
                          onClick={() => openPreview(course)}
                        >
                          Preview
                          <ArrowRight className="size-4" />
                        </Button>
                </div>
                    </Motion.article>
                  ))}
                </div>
            </TabsContent>
          ))}
        </Tabs>
                </div>

      <Dialog open={Boolean(dialogMode)} onOpenChange={(open) => !open && resetDialog()}>
        {dialogMode === "enroll" && (
          <DialogContent className="border border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-2xl sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold">
                Enroll — {selectedCourse.title}
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                Secure checkout with Razorpay. Apply optional coupons before
                proceeding.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Course price</span>
                  <span className="text-base font-semibold text-cyan-300">
                    ₹{selectedCourse.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Coupon codes are applied instantly. Taxes are included.
                </p>
                </div>

              <div className="grid gap-3">
                {[
                  {
                    name: "name",
                    label: "Full name",
                    placeholder: "Enter your name",
                    type: "text",
                  },
                  {
                    name: "email",
                    label: "Email address",
                    placeholder: "you@example.com",
                    type: "email",
                  },
                  {
                    name: "address",
                    label: "Billing address (optional)",
                    placeholder: "Apartment, area, city",
                    type: "text",
                  },
                  {
                    name: "mobile",
                    label: "Mobile number (optional)",
                    placeholder: "+91 90000 00000",
                    type: "tel",
                  },
                  {
                    name: "coupon",
                    label: "Coupon code (optional)",
                    placeholder: "SAVE10",
                    type: "text",
                  },
                ].map((field) => (
                  <label
                    key={field.name}
                    className="text-sm font-medium text-slate-200"
                  >
                    {field.label}
                  <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-0"
                    />
                  </label>
                ))}
                {message && (
                  <span
                    className={cn(
                      "text-xs font-medium",
                      message.includes("discount")
                        ? "text-cyan-300"
                        : "text-rose-300"
                    )}
                  >
                    {message}
                  </span>
                )}
                </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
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
                onClick={resetDialog}
              >
                Cancel
              </Button>
              <Button
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                onClick={startPayment}
              >
                Proceed to pay
              </Button>
            </DialogFooter>
          </DialogContent>
        )}

        {dialogMode === "preview" && (
          <DialogContent className="border border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-2xl sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold">
                {selectedCourse.title} — syllabus preview
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                Module-by-module breakdown with delivery cadence and lab focus.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[420px] space-y-4 overflow-y-auto pr-2">
              <Accordion type="single" collapsible className="border border-white/10 rounded-2xl bg-white/5">
                {(syllabusData[selectedCourse.title] ||
                  syllabusData["MERN Stack for Cyber Engineers"] ||
                  []
                ).map((item, index) => (
                  <AccordionItem
                    key={item.week}
                    value={`${selectedCourse.id ?? selectedCourse.title}-${index}`}
                    className="border-white/10 px-4"
                  >
                    <AccordionTrigger className="text-left text-sm font-medium text-slate-200 hover:text-cyan-200">
                        {item.week}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-slate-300">
                          {item.details}
                    </AccordionContent>
                  </AccordionItem>
                  ))}
              </Accordion>
                </div>
            <DialogFooter className="flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="rounded-full border-white/20 text-slate-200 hover:bg-white/10"
                onClick={() => generatePDF(selectedCourse.title)}
              >
                <Download className="size-4" />
                Download PDF
              </Button>
              <Button
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
                    onClick={() => {
                  resetDialog();
                  isSignedIn ? openEnroll(selectedCourse) : navigate("/login");
                }}
              >
                Enroll now
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Courses;


