import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Check, Zap, Shield, Database, Terminal, Lock, Globe, Code } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const pricingPlans = [
    {
      name: "Free Tier",
      description: "Perfect for getting started with basic OSINT",
      price: { monthly: 0, yearly: 0 },
      popular: false,
      features: [
        "5 OSINT Lookups/day",
        "Basic Email Lookup",
        "IP Geolocation",
        "Limited AI Agent Access",
        "Community Support",
      ],
      limitations: [
        "No Phone Lookup",
        "No Advanced Reports",
        "No API Access",
      ],
    },
    {
      name: "OSINT Pro",
      description: "Unlimited access to all OSINT tools",
      price: { monthly: 51, yearly: 510 },
      popular: true,
      features: [
        "Unlimited OSINT Lookups",
        "Email + Phone Lookup",
        "Advanced IP Intelligence",
        "Username OSINT Across Platforms",
        "Full AI Agent Access",
        "Data Export (CSV/JSON)",
        "Priority Support",
        "API Access (100 calls/day)",
      ],
      limitations: [],
    },
    {
      name: "Enterprise",
      description: "Custom solutions for organizations",
      price: { monthly: "Custom", yearly: "Custom" },
      popular: false,
      features: [
        "Everything in OSINT Pro",
        "Unlimited API Calls",
        "Custom Integrations",
        "Dedicated Account Manager",
        "SLA & 24/7 Support",
        "White-label Options",
        "Advanced Analytics Dashboard",
        "Team Collaboration Tools",
        "Custom Data Sources",
      ],
      limitations: [],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-16 px-4">
      {/* Header Section */}
      <Motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl text-center"
      >
        <Badge className="mb-4 bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30">
          <Terminal className="mr-2 size-4" />
          OSINT Subscription Plans
        </Badge>
        
        <h1 className="mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-5xl font-bold text-transparent sm:text-6xl font-orbitron neon-cyan">
          Unlock the Power of Intelligence
        </h1>
        
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300 font-rajdhani">
          Access premium OSINT tools, unlimited lookups, and advanced AI capabilities.
          Choose the plan that fits your investigation needs.
        </p>

        {/* Billing Toggle */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-12 inline-flex items-center gap-4 rounded-full border border-cyan-500/30 bg-slate-900/50 p-2 backdrop-blur-lg"
        >
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`rounded-full px-6 py-2 font-medium transition-all ${
              billingCycle === "monthly"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyber-cyan"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`rounded-full px-6 py-2 font-medium transition-all ${
              billingCycle === "yearly"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyber-cyan"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Yearly
            <span className="ml-2 text-xs text-green-400">Save 17%</span>
          </button>
        </Motion.div>
      </Motion.div>

      {/* Pricing Cards */}
      <Motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {pricingPlans.map((plan, index) => (
          <Motion.div
            key={plan.name}
            variants={itemVariants}
            className={`relative overflow-hidden rounded-2xl border ${
              plan.popular
                ? "border-cyan-500/50 bg-gradient-to-br from-slate-900/90 to-slate-800/90 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
                : "border-slate-700/50 bg-gradient-to-br from-slate-900/70 to-slate-800/70"
            } p-8 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:shadow-cyber-cyan`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -right-12 top-6 rotate-45 bg-gradient-to-r from-cyan-500 to-purple-600 px-12 py-1 text-xs font-bold uppercase tracking-wider shadow-lg">
                Most Popular
              </div>
            )}

            {/* Icon */}
            <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3">
              {index === 0 && <Shield className="size-8 text-cyan-400" />}
              {index === 1 && <Zap className="size-8 text-purple-400" />}
              {index === 2 && <Database className="size-8 text-green-400" />}
            </div>

            {/* Plan Name */}
            <h3 className="mb-2 text-2xl font-bold text-white font-orbitron">{plan.name}</h3>
            <p className="mb-6 text-sm text-slate-400">{plan.description}</p>

            {/* Price */}
            <div className="mb-6">
              {typeof plan.price[billingCycle] === "number" ? (
                <>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-cyan-400 neon-cyan">
                      ₹{plan.price[billingCycle]}
                    </span>
                    <span className="text-slate-400">
                      /{billingCycle === "monthly" ? "month" : "year"}
                    </span>
                  </div>
                  {billingCycle === "yearly" && plan.price.yearly > 0 && (
                    <p className="mt-2 text-sm text-green-400">
                      ₹{Math.round(plan.price.yearly / 12)}/month billed annually
                    </p>
                  )}
                </>
              ) : (
                <span className="text-4xl font-bold text-cyan-400 neon-cyan">Contact Us</span>
              )}
            </div>

            {/* CTA Button */}
            <Button
              className={`mb-6 w-full ${
                plan.popular
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 shadow-cyber-cyan"
                  : "bg-slate-700 hover:bg-slate-600"
              }`}
            >
              {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
            </Button>

            {/* Features */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-300">What's included:</p>
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 flex-shrink-0 text-green-400" />
                  <span className="text-sm text-slate-300">{feature}</span>
                </div>
              ))}
              
              {plan.limitations.length > 0 && (
                <>
                  <div className="my-4 border-t border-slate-700" />
                  <p className="text-sm font-semibold text-slate-400">Not included:</p>
                  {plan.limitations.map((limitation, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Lock className="mt-0.5 size-5 flex-shrink-0 text-slate-600" />
                      <span className="text-sm text-slate-500 line-through">{limitation}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </Motion.div>
        ))}
      </Motion.div>

      {/* Features Grid */}
      <Motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mx-auto mt-24 max-w-7xl"
      >
        <h2 className="mb-12 text-center text-4xl font-bold text-white font-orbitron">
          Why Choose <span className="text-cyan-400 neon-cyan">HACKETHICS138</span> OSINT?
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <Terminal className="size-8 text-cyan-400" />,
              title: "Real-time Intelligence",
              description: "Get instant results from multiple data sources with our advanced aggregation engine",
            },
            {
              icon: <Shield className="size-8 text-purple-400" />,
              title: "Secure & Private",
              description: "Your queries are encrypted and never logged. We prioritize your privacy and security",
            },
            {
              icon: <Globe className="size-8 text-green-400" />,
              title: "Global Coverage",
              description: "Access data from 150+ countries with localized intelligence gathering",
            },
            {
              icon: <Code className="size-8 text-blue-400" />,
              title: "Developer-Friendly API",
              description: "Integrate OSINT capabilities into your tools with our RESTful API",
            },
          ].map((feature, i) => (
            <Motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
              className="group rounded-xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-lg transition-all hover:border-cyan-500/50 hover:shadow-cyber-cyan"
            >
              <div className="mb-4 inline-flex rounded-lg bg-slate-800/50 p-3 group-hover:bg-cyan-500/10">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="text-sm text-slate-400">{feature.description}</p>
            </Motion.div>
          ))}
        </div>
      </Motion.div>

      {/* FAQ Section */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mx-auto mt-24 max-w-4xl text-center"
      >
        <h2 className="mb-6 text-3xl font-bold text-white font-orbitron">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4 text-left">
          {[
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.",
            },
            {
              q: "What payment methods do you accept?",
              a: "We accept all major credit cards, debit cards, UPI, and net banking through our secure Razorpay integration.",
            },
            {
              q: "Is there a free trial available?",
              a: "Yes! Our Free Tier gives you 5 lookups per day to test our platform. Upgrade anytime for unlimited access.",
            },
            {
              q: "Do you offer refunds?",
              a: "We offer a 7-day money-back guarantee if you're not satisfied with our service.",
            },
          ].map((faq, i) => (
            <Motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
              className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-lg"
            >
              <h3 className="mb-2 text-lg font-semibold text-cyan-400">{faq.q}</h3>
              <p className="text-slate-400">{faq.a}</p>
            </Motion.div>
          ))}
        </div>
      </Motion.div>

      {/* CTA Section */}
      <Motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mx-auto mt-24 max-w-4xl rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 p-12 text-center backdrop-blur-xl"
      >
        <h2 className="mb-4 text-4xl font-bold text-white font-orbitron">
          Ready to Start Investigating?
        </h2>
        <p className="mb-8 text-lg text-slate-300">
          Join hundreds of security researchers, journalists, and investigators using our platform.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-6 text-lg shadow-cyber-cyan hover:from-cyan-600 hover:to-purple-700">
            Start Free Trial
          </Button>
          <Button variant="outline" className="border-cyan-500/50 px-8 py-6 text-lg hover:bg-cyan-500/10">
            Contact Sales
          </Button>
        </div>
      </Motion.div>
    </div>
  );
};

export default PricingPage;

