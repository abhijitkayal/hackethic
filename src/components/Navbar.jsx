import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { motion as Motion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Menu, LogIn } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const navItems = useMemo(
    () => [
      { label: "Home", path: "/" },
      { label: "Courses", path: "/courses" },
      { label: "Services", path: "/features" },
      { label: "Pricing", path: "/pricing" },
      { label: "OSINT Tools", path: "/osinttool" },
      { label: "AI Agent", path: "/gpt" },
      { label: "Contact", path: "/contact" },
      { label: "Dashboard", path: "/dashboard" },
    ],
    []
  );

  const renderNavLinks = (onNavigate = () => undefined) => (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
      {navItems.map((item) => {
        const active = location.pathname === item.path;
        return (
          <Motion.div
            key={item.path}
            whileHover={{ y: -2 }}
            className="relative"
          >
            <Link
              to={item.path}
              onClick={onNavigate}
              className={cn(
                "relative px-4 py-2 text-sm font-medium font-rajdhani uppercase tracking-wider transition-all",
                active
                  ? "text-cyan-400"
                  : "text-slate-300 hover:text-cyan-300"
              )}
            >
              <span className="relative z-10">{item.label}</span>
              {active && (
                <Motion.span
                  layoutId="nav-bg"
                  className="absolute inset-0 rounded-md bg-cyan-500/10 border border-cyan-500/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          </Motion.div>
        );
      })}
    </div>
  );

  return (
    <Motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl"
    >
      <div className="flex w-full items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="group flex items-center">
          <div className="relative flex items-center justify-center rounded-lg border border-cyan-500/30 bg-slate-900/70 px-3 py-2 shadow-lg shadow-cyan-500/10 transition-all duration-300 group-hover:shadow-cyan-400/30 group-hover:scale-110 group-hover:border-cyan-400/50">
            <img
              src="/logo.jpg"
              alt="Hackethics138 Logo"
              className="h-10 w-auto"
            />
            <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {renderNavLinks()}
          <div className="flex items-center gap-3">
            <SignedOut>
              <Button
                asChild
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:from-cyan-400 hover:to-blue-500"
              >
                <Link to="/login" className="flex items-center gap-2 text-sm">
                  <LogIn className="size-4" />
                  Login / Sign Up
                </Link>
              </Button>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l border-white/10 bg-slate-900/95 text-slate-100 backdrop-blur-xl"
            >
              <nav className="flex h-full flex-col justify-between py-8">
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.4em] text-slate-500">
                      Navigate
                    </span>
                    <div className="mt-4 flex flex-col gap-2">
                      {navItems.map((item) => {
                        const active = location.pathname === item.path;
                        return (
                          <SheetClose asChild key={item.path}>
                            <Link
                              to={item.path}
                              className={cn(
                                "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                                active
                                  ? "bg-white/10 text-cyan-300"
                                  : "text-slate-200 hover:bg-white/10 hover:text-cyan-200"
                              )}
                            >
                              {item.label}
                            </Link>
                          </SheetClose>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                  <SignedOut>
                    <SheetClose asChild>
                      <Button
                        asChild
                        className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:from-cyan-400 hover:to-blue-500"
                      >
                        <Link to="/login" className="flex items-center gap-2">
                          <LogIn className="size-4" />
                          Login / Sign Up
                        </Link>
                      </Button>
                    </SheetClose>
                  </SignedOut>
                  <SignedIn>
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                      <span className="text-sm text-slate-300">Account</span>
                      <UserButton afterSignOutUrl="/" />
                    </div>
                  </SignedIn>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
    </Motion.header>
  );
};

export default Navbar;





// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";

// const Navbar = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const toggleTheme = () => {
//     document.body.setAttribute("data-bs-theme", darkMode ? "light" : "dark");
//     setDarkMode(!darkMode);
//   };

  
//   const { isSignedIn } = useUser();
//   const navigate = useNavigate();

//   const handleProtectedClick = (action) => {
//     if (!isSignedIn) {
//       console.log(isSignedIn);
//       // alert("Please login first to continue.");
      
//       return;
//     }
//     action(); 
//   };

//   const openFeature = () => {
//     navigate("/features");
//   };
//    const openCourses= () => {
//     navigate("/courses");
//   };
//     const opengpt= () => {
//     navigate("/gpt");
//   };
//     const openDashboard= () => {
//     navigate("/Dashboard");
//   };
//     const openTool= () => {
//     navigate("/osinttool");
//   };
//   const openContact=()=>{
//     navigate("/contact");
//   }


//   return (
//     <nav className="navbar navbar-expand-lg sticky-top navbar-dark bg-dark">
//       <div className="container flex justify-between items-center py-1">
//         <a href="#" className="flex items-center gap-2">
//           <i className="bi bi-shield-lock-fill fs-4 text-white"></i>
//           <div>
//             <div className="font-bold text-white">Hackethics138</div>
//             <div className="text-sm opacity-80 text-white">Cybersecurity · OSINT · AI</div>
//           </div>
//         </a>

//         <button
//           className="lg:hidden text-white text-2xl"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? "✖" : "☰"}
//         </button>

//         <ul
//           className={`flex flex-col lg:flex-row lg:static top-full w-full text-white lg:w-auto transition-all duration-300 ${
//             menuOpen ? "block " : "hidden lg:flex"
//           }`}
//         >

          
//             <li>
//             <Link to="/" className="block px-2 py-2 nav-link text-white " onClick={() => setMenuOpen(false)}>
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link to="/courses" className="block px-2 py-2 nav-link text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(openCourses)}}>
//               Courses
//             </Link>
//           </li>
//           <li>
//             <Link to="/features" className="block nav-link  px-2 py-2 text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(openFeature)}}>
//               Services
//             </Link>
//           </li>
//           <li>
//             <Link to="/osinttool" className="block nav-link px-2 py-2 text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(openTool)}}>
//               OSINT Tools
//             </Link>
//           </li>
//           <li>
//             <Link to="/gpt" className="block nav-link px-2 py-2 text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(opengpt)}}>
//               AI Agent
//             </Link>
//           </li>
//           <li>
//             <Link to="/contact" className="block nav-link px-2 py-2 text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(openContact)}}>
//               Contact
//             </Link>
//           </li>
//           <li>
//             <Link to="/dashboard" className="block px-2 py-2 nav-link text-white" onClick={() => {setMenuOpen(false);  handleProtectedClick(openDashboard)}}>
//               Dashboard
//             </Link>
//           </li>
          
//           {/* Auth */}
//           <SignedOut>
//             <Link to="/login" className="block nav-link px-2 py-2 text-white" onClick={() => setMenuOpen(false)}>
//               Login
//             </Link>
//             <Link to="/signup" className="block nav-link px-2 py-2 text-white" onClick={() => setMenuOpen(false)}>
//               Sign Up
//             </Link>
            
//           </SignedOut>
//           <SignedIn>


//             <li className="px-4 py-2">
//               <UserButton afterSignOutUrl="/" />
//             </li>
//           </SignedIn>

//           <li className="nav-item ms-3 d-flex align-items-center">
//                  <div className="form-check form-switch mb-0">
//                    <input
//                      className="form-check-input"
//                      type="checkbox"
//                      id="themeToggle"
//                      aria-label="Toggle dark mode"
//                      onClick={toggleTheme}
//                    />
//                    <label
//                      className="form-check-label small"
//                      htmlFor="themeToggle"
//                      style={{ color: "#fff" }}
//                    >
//                      <i id="themeIcon" className="bi bi-sun"></i>
//                    </label>
//                  </div>
//                </li>
          
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
// import { motion } from "framer-motion";

// const Navbar = () => {
//   const [darkMode, setDarkMode] = useState(true);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const location = useLocation();

//   const toggleTheme = () => {
//     const newTheme = darkMode ? "light" : "dark";
//     document.body.setAttribute("data-bs-theme", newTheme);
//     document.body.setAttribute("data-theme", newTheme);
//     setDarkMode(!darkMode);
//   };

//   // Default dark theme
//   useEffect(() => {
//     document.body.setAttribute("data-bs-theme", "dark");
//     document.body.setAttribute("data-theme", "dark");
//   }, []);

//   const isActive = (path) => location.pathname === path;

//   return (
//     <motion.nav
//       initial={{ y: -40, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//       className="sticky top-0 z-50 backdrop-blur-md bg-gray-900/50 border-b border-white/10 shadow-lg"
//     >
//       <div className="container flex justify-between items-center py-2">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="navbar-brand flex items-center text-white gap-2 hover:text-blue-400 transition-all duration-200"
//         >
//           <i className="bi bi-shield-lock-fill fs-4 text-blue-400"></i>
//           <div>
//             <div className="fw-bold text-lg">Hackethics138</div>
//             <div className="small opacity-75">Cybersecurity · OSINT · AI</div>
//           </div>
//         </Link>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="lg:hidden text-white text-2xl"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? "✖" : "☰"}
//         </button>

//         {/* Nav Links */}
//         <motion.ul
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//           className={`flex flex-col lg:flex-row lg:static top-full left-0 w-full lg:w-auto bg-gray-900/70 lg:bg-transparent backdrop-blur-md text-white transition-all duration-300 ${
//             menuOpen ? "block" : "hidden lg:flex"
//           }`}
//         >
//           {[
//             { to: "/", label: "Home" },
//             { to: "/courses", label: "Courses" },
//             { to: "/features", label: "Services" },
//             { to: "/osinttool", label: "OSINT Tools" },
//             { to: "/gpt", label: "AI Agent" },
//             { to: "/contact", label: "Contact" },
//             { to: "/dashboard", label: "Dashboard" },
//           ].map((item) => (
//             <motion.li key={item.to} whileHover={{ scale: 1.1 }}>
//               <Link
//                 to={item.to}
//                 onClick={() => setMenuOpen(false)}
//                 className={`block px-3 py-2 rounded-md transition-all duration-200 ${
//                   isActive(item.to)
//                     ? "text-blue-400 border-b-2 border-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             </motion.li>
//           ))}

//           {/* Clerk Authentication */}
//           <SignedOut>
//             <motion.li whileHover={{ scale: 1.05 }}>
//               <Link
//                 to="/login"
//                 onClick={() => setMenuOpen(false)}
//                 className="block px-3 py-2 hover:text-blue-400"
//               >
//                 Login / Sign Up
//               </Link>
//             </motion.li>
//           </SignedOut>

//           <SignedIn>
//             <li className="px-3 py-2">
//               <UserButton afterSignOutUrl="/" />
//             </li>
//           </SignedIn>

//           {/* Theme Toggle */}
//           <motion.li
//             whileHover={{ rotate: 15 }}
//             className="nav-item ms-3 d-flex align-items-center"
//           >
//             <div className="form-check form-switch mb-0">
//               <input
//                 className="form-check-input cursor-pointer"
//                 type="checkbox"
//                 id="themeToggle"
//                 onClick={toggleTheme}
//               />
//               <label
//                 className="form-check-label small text-white cursor-pointer"
//                 htmlFor="themeToggle"
//               >
//                 <i
//                   id="themeIcon"
//                   className={`bi ${darkMode ? "bi-moon" : "bi-sun"}`}
//                 ></i>
//               </label>
//             </div>
//           </motion.li>
//         </motion.ul>
//       </div>
//     </motion.nav>
//   );
// };

// export default Navbar;
