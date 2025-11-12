import React from "react";
import { motion as Motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const testimonials = [
  {
    quote:
      "The Beginner OSINT course gave me hands-on skills I could deploy in my SOC workflows the same week.",
    author: "Amit",
    role: "Threat Analyst, Fintech",
  },
  {
    quote:
      "Labs felt like live incidents. The mentor feedback loops on my reports were game changing.",
    author: "Sara",
    role: "Security Consultant",
  },
];

const faqItems = [
  {
    question: "Do I receive a certificate after completing a course?",
    answer:
      "Yes. All paid courses include a verified certificate, issued within 2 business days of completing assessments.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "We offer a 7-day, no-questions-asked refund on self-paced courses. For instructor-led cohorts, we provide prorated refunds aligned to the consumed sessions.",
  },
  {
    question: "Can my team access private cohorts?",
    answer:
      "Absolutely. We run private cohorts with custom labs, reporting templates and week-by-week check-ins for internal security teams.",
  },
];

const TestimonialsAndFAQ = () => {
  return (
    <section id="testimonials" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-[10%] h-44 w-44 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[18%] top-[40%] h-48 w-48 rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="space-y-4 text-center">
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
            Trusted by learners worldwide
          </Badge>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
            Voices from our cohorts
          </h2>
          <p className="text-base text-slate-400 sm:text-lg">
            Practitioners, founders and analysts level up through immersive
            labs, mentorship and real-world playbooks.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {testimonials.map((item, index) => (
            <Motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-left shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-500/0 via-cyan-500/0 to-blue-500/0 transition group-hover:from-cyan-500/10 group-hover:via-cyan-500/5 group-hover:to-blue-500/20" />
              <p className="text-lg leading-relaxed text-slate-200">
                “{item.quote}”
              </p>
              <footer className="mt-6 text-sm text-slate-400">
                <span className="font-semibold text-slate-200">
                  {item.author}
                </span>{" "}
                · {item.role}
              </footer>
            </Motion.blockquote>
          ))}
        </div>

        <div id="faq" className="mt-16 space-y-6">
          <div className="space-y-3 text-center">
            <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              FAQs
            </Badge>
            <h3 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Common questions
            </h3>
            <p className="text-base text-slate-400">
              Need more details? Drop us a message and we’ll respond within 12
              hours.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 backdrop-blur-xl"
          >
            {faqItems.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`faq-${index}`}
                className="border-b border-white/10 last:border-0"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-slate-200 hover:text-cyan-200">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-slate-400">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAndFAQ;
