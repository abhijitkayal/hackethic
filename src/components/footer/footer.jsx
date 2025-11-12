import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Terminal, Shield, Zap } from "lucide-react";

const EnrollAndFooter = () => {
  return (
    <footer className="relative mt-24 border-t border-cyber-cyan/20 bg-slate-950/90 py-16 text-slate-300 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
      
      {/* Main Footer Content */}
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="group inline-flex items-center">
              <div className="relative flex items-center justify-center rounded-lg border border-cyan-500/30 bg-slate-900/80 px-3 py-2 shadow-lg shadow-cyan-500/10 transition-all duration-300 group-hover:shadow-cyan-400/30 group-hover:scale-110 group-hover:border-cyan-400/50">
                <img 
                  src="/logo.jpg" 
                  alt="Hackethics138 Logo" 
                  className="h-10 w-auto"
                />
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-rajdhani">
              Elite cybersecurity training platform. Master ethical hacking, OSINT, and AI-powered security analysis.
            </p>
            <div className="flex gap-2">
              <div className="rounded-lg bg-cyan-500/10 p-2 border border-cyan-500/20">
                <Shield className="size-4 text-cyan-400" />
              </div>
              <div className="rounded-lg bg-purple-500/10 p-2 border border-purple-500/20">
                <Terminal className="size-4 text-purple-400" />
              </div>
              <div className="rounded-lg bg-green-500/10 p-2 border border-green-500/20">
                <Zap className="size-4 text-green-400" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-orbitron">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Courses", path: "/courses" },
                { label: "Services", path: "/features" },
                { label: "Pricing", path: "/pricing" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="text-cyan-500/50 group-hover:text-cyan-400">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Features */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-orbitron">
              Tools & Features
            </h3>
            <ul className="space-y-2">
              {[
                { label: "OSINT Tools", path: "/osinttool" },
                { label: "AI Agent", path: "/gpt" },
                { label: "Dashboard", path: "/dashboard" },
                { label: "Testimonials", path: "/testimonials" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="text-cyan-500/50 group-hover:text-cyan-400">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-orbitron">
              Start Learning
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Join the elite cybersecurity community. Get started with our courses today.
            </p>
            <Button
              asChild
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 shadow-cyber-cyan font-orbitron"
            >
              <Link to="/courses">Explore Courses</Link>
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} HACKETHICS138. All rights reserved. Prices in INR (₹).
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Practice responsibly & within authorized scopes.
          </p>
        </div>
      </div>

      {/* Cyber Grid Background */}
      <div className="pointer-events-none absolute inset-0 opacity-5 hex-pattern" />
    </footer>
  );
};

export default EnrollAndFooter;
