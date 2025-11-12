import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  X,
  Terminal,
  Shield,
  Code,
  Database,
  Lock,
  Wifi,
  Zap,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const teamMembers = [
  {
    id: 1,
    name: "Vikas Jahangir",
    type: "Hacker",
    role: "Lead Offensive Hacker",
    specialty: "Advanced Red Team Ops",
    level: "Offensive Lead",
    icon: Shield,
    avatar: "VJ",
    color: "cyan",
    bio: "Vikas heads offensive simulations for enterprise clients, specialising in stealth privilege escalation, zero-day hunting and red team leadership.",
    skills: ["Red Team Leadership", "Active Directory Abuse", "Custom Exploit Dev", "OSINT Recon"],
    position: { top: "9%", left: "10%" },
  },
  {
    id: 2,
    name: "Vishal Kumar Bharti",
    type: "Hacker",
    role: "Senior Threat Hunter",
    specialty: "Adversary Emulation",
    level: "Threat Lead",
    icon: Terminal,
    avatar: "VB",
    color: "purple",
    bio: "Former blue-teamer turned hunter. Vishal mirrors adversary playbooks to stress-test SOC detections and keep pipelines sharp.",
    skills: ["Threat Hunting", "Adversary Emulation", "SIEM Tuning", "Purple Team Ops"],
    position: { top: "5%", left: "42%" },
  },
  {
    id: 3,
    name: "Harsh Sandilya",
    type: "Hacker",
    role: "Exploit Researcher",
    specialty: "Malware & Binary Analysis",
    level: "Ops Specialist",
    icon: Zap,
    avatar: "HS",
    color: "green",
    bio: "Harsh builds custom implants and weaponises proof-of-concepts during covert operations. Loves tearing apart obfuscated loaders and evasive tooling.",
    skills: ["Reverse Engineering", "Shellcode Crafting", "Malware Analysis", "Evasion"],
    position: { top: "8%", left: "70%" },
  },
  {
    id: 4,
    name: "Akash Mishra",
    type: "Hacker",
    role: "Cloud Breach Specialist",
    specialty: "Infrastructure Hacking",
    level: "Cloud Raider",
    icon: Wifi,
    avatar: "AM",
    color: "cyan",
    bio: "Akash focuses on multi-cloud tradecraft—abusing misconfigurations, CI/CD weaknesses and supply-chain pivots for initial access and lateral movement.",
    skills: ["Cloud Pentesting", "IaC Review", "Supply-chain Attacks", "Credential Harvesting"],
    position: { top: "30%", left: "30%" },
  },
  {
    id: 5,
    name: "Abhishek",
    type: "Developer",
    role: "Senior Full-Stack Developer",
    specialty: "Secure App Engineering",
    level: "Platform Engineer",
    icon: Code,
    avatar: "AB",
    color: "purple",
    bio: "Abhishek architects the platform UI stack with secure-by-design patterns, wiring every exploit report into resilient product features.",
    skills: ["React & Vite", "Secure SDLC", "Tailwind & UI Systems", "API Integration"],
    position: { top: "58%", left: "18%" },
  },
  {
    id: 6,
    name: "Abhijit",
    type: "Developer",
    role: "Backend Systems Developer",
    specialty: "Scalable Platform Services",
    level: "Core Services",
    icon: Database,
    avatar: "AJ",
    color: "green",
    bio: "Abhijit hardens ingestion pipelines and real-time data services, translating hacker telemetry into resilient backend capabilities.",
    skills: ["Node.js & Go", "Distributed Systems", "Database Security", "API Hardening"],
    position: { top: "68%", left: "45%" },
  },
  {
    id: 7,
    name: "Hardik",
    type: "Developer",
    role: "Security Automation Engineer",
    specialty: "DevSecOps Tooling",
    level: "Automation Lead",
    icon: Lock,
    avatar: "HK",
    color: "cyan",
    bio: "Hardik builds automation that weaponises detections into CI/CD and fuses hacker telemetry with platform analytics for continuous hardening.",
    skills: ["DevSecOps Automation", "Pipeline Security", "Observability", "Infrastructure as Code"],
    position: { top: "60%", left: "72%" },
  },
];

const TeamEmulator = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const personaMeta = {
    Hacker: {
      icon: ShieldAlert,
      label: "Hacker",
      badgeClass: "border-cyan-500/40 text-cyan-300 bg-cyan-500/10",
    },
    Developer: {
      icon: Wrench,
      label: "Developer",
      badgeClass: "border-purple-500/40 text-purple-300 bg-purple-500/10",
    },
  };

  const getColorClasses = (color) => {
    const colors = {
      cyan: {
        bg: "from-cyan-500/20 to-blue-600/20",
        border: "border-cyan-500/40",
        text: "text-cyan-400",
        shadow: "shadow-cyan-500/20",
        glow: "bg-cyan-500",
      },
      purple: {
        bg: "from-purple-500/20 to-pink-600/20",
        border: "border-purple-500/40",
        text: "text-purple-400",
        shadow: "shadow-purple-500/20",
        glow: "bg-purple-500",
      },
      green: {
        bg: "from-green-500/20 to-emerald-600/20",
        border: "border-green-500/40",
        text: "text-green-400",
        shadow: "shadow-green-500/20",
        glow: "bg-green-500",
      },
    };
    return colors[color] || colors.cyan;
  };

  return (
    <>
      {/* Floating Team Member Avatars */}
      <div className="relative h-[500px] w-full">
        {/* Emulator Terminal Window */}
        <div className="absolute inset-0 rounded-xl border border-cyan-500/20 bg-slate-950/40 backdrop-blur-sm overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center gap-2 border-b border-cyan-500/20 bg-slate-900/60 px-4 py-2">
            <div className="flex gap-1.5">
              <div className="size-3 rounded-full bg-red-500/80" />
              <div className="size-3 rounded-full bg-yellow-500/80" />
              <div className="size-3 rounded-full bg-green-500/80 animate-pulse" />
            </div>
            <span className="ml-3 text-xs font-mono text-cyan-400">
              team_roster.exe — ELITE OPERATORS
            </span>
          </div>

          {/* Emulator Content Area */}
          <div className="relative h-[calc(100%-40px)] p-6">
            <div className="absolute inset-0 opacity-5">
              <div className="h-full w-full" style={{
                backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.1) 2px, rgba(6, 182, 212, 0.1) 4px),
                                  repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(6, 182, 212, 0.1) 2px, rgba(6, 182, 212, 0.1) 4px)`,
                backgroundSize: '30px 30px'
              }} />
            </div>

            {/* Team Member Nodes */}
            {teamMembers.map((member) => {
              const IconComponent = member.icon;
              const colors = getColorClasses(member.color);
              
              return (
                <Motion.button
                  key={member.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: member.id * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  onClick={() => setSelectedMember(member)}
                  className={`absolute cursor-pointer group`}
                  style={member.position}
                >
                  {/* Animated Connection Lines */}
                  <Motion.div
                    className="absolute inset-0 -z-10"
                    animate={{
                      boxShadow: [
                        `0 0 20px ${member.color === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : member.color === 'purple' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                        `0 0 40px ${member.color === 'cyan' ? 'rgba(6, 182, 212, 0.5)' : member.color === 'purple' ? 'rgba(168, 85, 247, 0.5)' : 'rgba(16, 185, 129, 0.5)'}`,
                        `0 0 20px ${member.color === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : member.color === 'purple' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  <div className={`relative flex flex-col items-center gap-2`}>
                    {/* Avatar Circle */}
                    <div className={`relative size-16 rounded-full border-2 ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm ${colors.shadow} shadow-lg overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <IconComponent className={`size-6 ${colors.text}`} />
                      </div>
                      <div className={`absolute -top-1 -right-1 size-3 rounded-full ${colors.glow} animate-pulse`} />
                      
                      {/* Status Ring */}
                      <Motion.div
                        className={`absolute inset-0 rounded-full border-2 ${colors.border}`}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        style={{
                          background: `conic-gradient(from 0deg, transparent 0deg, ${member.color === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : member.color === 'purple' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(16, 185, 129, 0.3)'} 90deg, transparent 100deg)`,
                        }}
                      />
                    </div>

                    {/* Name Tag */}
                    <div className={`opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded border ${colors.border} bg-slate-900/90 backdrop-blur-sm`}>
                      <p className={`text-xs font-mono ${colors.text} whitespace-nowrap`}>
                        {member.name}
                      </p>
                    </div>
                  </div>
                </Motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <>
            {/* Backdrop */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal */}
            <Motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 p-4"
            >
              <div className="relative flex max-h-[80vh] flex-col overflow-hidden rounded-xl border border-cyan-500/30 bg-slate-950/95 backdrop-blur-xl shadow-2xl">
                {/* Terminal Header */}
                <div className="flex flex-col gap-3 border-b border-cyan-500/20 bg-slate-900/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="size-3 rounded-full bg-red-500" />
                      <div className="size-3 rounded-full bg-yellow-500" />
                      <div className="size-3 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <span className="text-xs font-mono text-cyan-400">
                      operator_profile_{selectedMember.id}.dat
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(() => {
                      const persona = personaMeta[selectedMember.type] ?? personaMeta.Hacker;
                      const PersonaIcon = persona.icon;
                      return (
                        <Badge className={`flex items-center gap-2 ${persona.badgeClass}`}>
                          <PersonaIcon className="size-3.5" />
                          <span className="font-mono text-xs tracking-widest">{persona.label}</span>
                        </Badge>
                      );
                    })()}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedMember(null)}
                    className="size-8 p-0 hover:bg-red-500/20 hover:text-red-400"
                  >
                    <X className="size-4" />
                  </Button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Header Section */}
                  <div className="flex items-start gap-4">
                    <div className={`relative size-24 rounded-lg border-2 ${getColorClasses(selectedMember.color).border} bg-gradient-to-br ${getColorClasses(selectedMember.color).bg} flex items-center justify-center`}>
                      {(() => {
                        const IconComponent = selectedMember.icon;
                        return <IconComponent className={`size-12 ${getColorClasses(selectedMember.color).text}`} />;
                      })()}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white font-orbitron">
                        {selectedMember.name}
                      </h3>
                      <p className="text-cyan-400 font-mono text-sm mt-1">
                        {selectedMember.role}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Badge className={`${getColorClasses(selectedMember.color).border} ${getColorClasses(selectedMember.color).text} bg-slate-900/50 font-mono text-xs`}>
                          {selectedMember.level.toUpperCase()}
                        </Badge>
                        <Badge className="border-slate-700 text-slate-400 bg-slate-900/50 font-mono text-xs">
                          {selectedMember.specialty}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Bio Section */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-cyan-400 font-mono uppercase tracking-wider">
                      [BIOGRAPHY]
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-rajdhani">
                      {selectedMember.bio}
                    </p>
                  </div>

                  {/* Skills Section */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-cyan-400 font-mono uppercase tracking-wider">
                      [CORE COMPETENCIES]
                    </h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {selectedMember.skills.map((skill, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 rounded border border-slate-700/50 bg-slate-900/50 px-3 py-2"
                        >
                          <span className="text-green-400 font-mono text-xs">└─</span>
                          <span className="text-slate-300 text-sm font-rajdhani">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status Bar */}
                  <div className="border-t border-slate-800 pt-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-green-400">
                        STATUS: <span className="animate-pulse">● ACTIVE</span>
                      </span>
                      <span className="text-slate-500">
                        CLEARANCE: LEVEL-{selectedMember.type === "Hacker" ? "5" : "3"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default TeamEmulator;

