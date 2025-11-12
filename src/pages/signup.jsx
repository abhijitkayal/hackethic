
import React, { useEffect, useState } from "react";
import { useSignUp, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const CustomSignUp = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isSignedIn) navigate("/dashboard");
  }, [isSignedIn, navigate]);

  const handleSignUp = async (event) => {
    event.preventDefault();
    if (!isLoaded) return;

    setError("");
    setStatusMessage("");
    setIsSubmitting(true);

    try {
      await signUp.create({
        emailAddress: email,
        password,
      });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
      setStatusMessage("Verification code sent. Check your inbox.");
    } catch (err) {
      console.error(err);
      setStatusMessage("");
      setError(err.errors?.[0]?.message || "Unable to sign up right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerify = async (event) => {
    event.preventDefault();
    if (!isLoaded) return;

    setError("");
    setStatusMessage("Verifying code...");
    setIsVerifying(true);

    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        navigate("/dashboard");
      } else {
        setError("Verification failed. Try a fresh code.");
      }
    } catch (err) {
      console.error(err);
      setError(err.errors?.[0]?.message || "Invalid verification code");
    } finally {
      setStatusMessage("");
      setIsVerifying(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-[-10%] h-64 w-64 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-1/4 bottom-[-10%] h-72 w-72 rounded-full bg-blue-600/20 blur-[160px]" />
      </div>

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
            Join Hackethics
          </Badge>
          <h1 className="text-2xl font-semibold text-slate-50">
            Create your account
          </h1>
          <p className="text-sm text-slate-400">
            Access immersive OSINT labs, AI copilots and member-only tooling.
          </p>
        </div>

        {!pendingVerification ? (
          <form onSubmit={handleSignUp} className="mt-8 space-y-4">
            <label className="space-y-2 text-sm font-medium text-slate-200">
              Email address
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-white/15 bg-slate-900/70 text-slate-100"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-200">
              Password
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-white/15 bg-slate-900/70 text-slate-100 pr-24"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-900/80 px-3 text-xs text-slate-300 hover:text-cyan-200"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </Button>
              </div>
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Sign up"
              )}
            </Button>

            {statusMessage && (
              <p className="text-center text-sm text-cyan-200">{statusMessage}</p>
            )}

            <p className="text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="text-cyan-200 hover:text-cyan-100">
                Log in
              </Link>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-8 space-y-4">
            <label className="space-y-2 text-sm font-medium text-slate-200">
              Enter verification code
              <Input
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                className="border-white/15 bg-slate-900/70 text-slate-100"
              />
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500"
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying code...
                </>
              ) : (
                "Verify email"
              )}
            </Button>

            {statusMessage && (
              <p className="text-center text-sm text-cyan-200">{statusMessage}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default CustomSignUp;
