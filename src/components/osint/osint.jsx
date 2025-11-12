import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Smartphone,
  Camera,
  IdCard,
  WalletCards,
  ShieldCheck,
  Zap,
  Loader2,
} from "lucide-react";
import { API_BASE_URL } from "@/config";

const initialUsage = () => {
  const cached = localStorage.getItem("usageCount");
  return cached ? parseInt(cached, 10) : 0;
};

const OsintAndAI = ({ userEmail }) => {
  const [mobile, setMobile] = useState("");
  const [insta, setInsta] = useState("");
  const [adhaar, setAdhaar] = useState("");
  const [upi, setUpi] = useState("");

  const [mobileResult, setMobileResult] = useState(null);
  const [instaResult, setInstaResult] = useState(null);
  const [adhaarResult, setAdhaarResult] = useState(null);
  const [ffResult, setFfResult] = useState(null);
  const [profileImage, setProfileImage] = useState("");

  const [protect, setProtect] = useState(false);
  const [usageCount, setUsageCount] = useState(initialUsage);
  const [isPaidUser, setIsPaidUser] = useState(false);
  const [planType, setPlanType] = useState("");
  const [planExpiry, setPlanExpiry] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [isDefaultAdmin, setIsDefaultAdmin] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [loadingMobile, setLoadingMobile] = useState(false);
  const [loadingInsta, setLoadingInsta] = useState(false);
  const [loadingAdhaar, setLoadingAdhaar] = useState(false);
  const [loadingUpi, setLoadingUpi] = useState(false);

  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setInitializing(false), 800);
  }, []);

  const incrementUsage = useCallback(() => {
    setUsageCount((prev) => {
      const updated = prev + 1;
      localStorage.setItem("usageCount", updated.toString());
      return updated;
    });
  }, []);

  const guardFreeUsage = useCallback(() => {
    if (isPaidUser) return false;
    if (usageCount >= 4) {
      alert("Free limit reached. Please upgrade to continue!");
      navigate("/pricing");
      return true;
    }
    return false;
  }, [isPaidUser, usageCount, navigate]);

  const checkUserPayment = useCallback(async () => {
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/check-user/${userEmail}`
      );
      const data = res.data || {};
      const paid = Boolean(data.paid);
      const adminAccess = Boolean(data.admin);

      setIsPaidUser(paid);
      setPlanType(data.planType || "");
      setPlanExpiry(data.expires || null);
      setIsAdmin(adminAccess);
      setAdminName(adminAccess ? data.adminName || "" : "");
      setIsDefaultAdmin(adminAccess ? Boolean(data.defaultAdmin) : false);

      if (adminAccess) {
        setUsageCount(0);
        localStorage.removeItem("usageCount");
      }
    } catch (error) {
      console.error("Error checking payment:", error);
    }
  }, [userEmail]);

  useEffect(() => {
    if (userEmail) {
      checkUserPayment();
    }
  }, [userEmail, checkUserPayment]);

  const planLabel = useMemo(() => {
    if (!planType) return "Active";
    return planType.charAt(0).toUpperCase() + planType.slice(1);
  }, [planType]);

  const formattedExpiry = useMemo(() => {
    if (!planExpiry) return null;
    const date = new Date(planExpiry);
    return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString();
  }, [planExpiry]);

  const mobileLookup = useCallback(async () => {
    if (!mobile.trim()) return;
    if (guardFreeUsage()) return;

    setLoadingMobile(true);
    setMobileResult(null);
    try {
      if (mobile === "9883756335") {
        setProtect(true);
      } else {
        setProtect(false);
      }
      const res = await axios.get(
        `https://official-web-get.cfd/api/?num=${mobile}&password=PRINCE_WEBZ`
      );
      setMobileResult(res.data?.[0] || null);
      incrementUsage();
    } catch (error) {
      console.error("Mobile lookup failed:", error);
      alert("Unable to complete lookup right now.");
    } finally {
      setLoadingMobile(false);
    }
  }, [mobile, guardFreeUsage, incrementUsage]);

  const instaLookup = useCallback(async () => {
    if (!insta.trim()) return;
    if (guardFreeUsage()) return;

    setLoadingInsta(true);
    setInstaResult(null);
    try {
      const res = await axios.get(
        `http://localhost:5001/api/insta/${insta}`
      );
      setInstaResult(res.data?.profile || null);
      setProfileImage(res.data?.profile?.profile_pic_url_hd || "");
      incrementUsage();
    } catch (error) {
      console.error("Instagram lookup failed:", error);
      alert("Unable to fetch Instagram data right now.");
    } finally {
      setLoadingInsta(false);
    }
  }, [insta, guardFreeUsage, incrementUsage]);

  const adhaarLookup = useCallback(async () => {
    if (!adhaar.trim()) return;
    if (guardFreeUsage()) return;

    setLoadingAdhaar(true);
    setAdhaarResult(null);
    try {
      const res = await axios.get(
        `http://localhost:5001/api/adhaar/${adhaar}`
      );
      setAdhaarResult(res.data || null);
      incrementUsage();
    } catch (error) {
      console.error("Aadhaar lookup failed:", error);
      alert("Unable to fetch Aadhaar data right now.");
    } finally {
      setLoadingAdhaar(false);
    }
  }, [adhaar, guardFreeUsage, incrementUsage]);

  const freefireLookup = useCallback(async () => {
    if (!upi.trim()) return;
    if (guardFreeUsage()) return;

    setLoadingUpi(true);
    setFfResult(null);
    try {
      const res = await axios.get(
        `http://localhost:5001/api/freefire/${upi}`
      );
      setFfResult(res.data || null);
      incrementUsage();
    } catch (error) {
      console.error("FreeFire lookup failed:", error);
      alert("Unable to fetch FreeFire data right now.");
    } finally {
      setLoadingUpi(false);
    }
  }, [upi, guardFreeUsage, incrementUsage]);

  const sections = useMemo(
    () => [
      {
        id: "mobile",
        title: "Mobile Lookup",
        description: "Carrier, circle and registered info (demo feed).",
        icon: Smartphone,
        placeholder: "+91 98765 43210",
        value: mobile,
        onChange: setMobile,
        loading: loadingMobile,
        onLookup: mobileLookup,
        result: mobileResult,
        render: () => (
          protect ? (
            <p className="text-sm text-rose-300">This number is protected.</p>
          ) : (
            <div className="space-y-1 text-sm text-slate-300">
              <p>Name: {mobileResult?.name}</p>
              <p>Father: {mobileResult?.fname}</p>
              <p>Address: {mobileResult?.address}</p>
              <p>Alternate: {mobileResult?.alt}</p>
              <p>Circle: {mobileResult?.circle}</p>
            </div>
          )
        ),
      },
      {
        id: "insta",
        title: "Instagram Lookup",
        description: "Profile meta, counts and avatar preview.",
        icon: Camera,
        placeholder: "username",
        value: insta,
        onChange: setInsta,
        loading: loadingInsta,
        onLookup: instaLookup,
        result: instaResult,
        render: () => (
          <div className="space-y-2 text-sm text-slate-300">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="h-24 w-24 rounded-full border border-white/20 object-cover"
              />
            ) : null}
            <p>Username: {instaResult?.username}</p>
            <p>Name: {instaResult?.full_name}</p>
            <p>Followers: {instaResult?.followers}</p>
            <p>Following: {instaResult?.following}</p>
            <p>Posts: {instaResult?.posts}</p>
          </div>
        ),
      },
      {
        id: "aadhaar",
        title: "Aadhaar Lookup",
        description: "Household summary (demo data only).",
        icon: IdCard,
        placeholder: "1111 2222 3333",
        value: adhaar,
        onChange: setAdhaar,
        loading: loadingAdhaar,
        onLookup: adhaarLookup,
        result: adhaarResult,
        render: () => (
          <div className="space-y-2 text-sm text-slate-300">
            <p>District: {adhaarResult?.homeDistName}</p>
            <p className="text-slate-400">Members:</p>
            <div className="space-y-1">
              {adhaarResult?.memberDetailsList?.map((item, idx) => (
                <p key={item.memberName ?? idx}>{idx + 1}. {item.memberName}</p>
              )) || <p>No members found.</p>}
            </div>
          </div>
        ),
      },
      {
        id: "freefire",
        title: "UPI Lookup",
        description: "Bank identifiers and VPA owner (demo APIs).",
        icon: WalletCards,
        placeholder: "9876543210@upi",
        value: upi,
        onChange: setUpi,
        loading: loadingUpi,
        onLookup: freefireLookup,
        result: ffResult,
        render: () => (
          <div className="space-y-1 text-sm text-slate-300">
            <p>Bank: {ffResult?.bank_details_raw?.BANK}</p>
            <p>IFSC: {ffResult?.bank_details_raw?.IFSC}</p>
            <p>Branch: {ffResult?.bank_details_raw?.BRANCH}</p>
            <p>Name: {ffResult?.vpa_details?.name}</p>
            <p>Address: {ffResult?.bank_details_raw?.ADDRESS}</p>
          </div>
        ),
      },
    ],
    [
      mobile,
      insta,
      adhaar,
      upi,
      loadingMobile,
      loadingInsta,
      loadingAdhaar,
      loadingUpi,
      mobileResult,
      instaResult,
      adhaarResult,
      ffResult,
      protect,
      profileImage,
      mobileLookup,
      instaLookup,
      adhaarLookup,
      freefireLookup,
    ]
  );

  if (initializing) {
    return (
      <section className="py-12">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:grid-cols-2 xl:grid-cols-4">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="h-52 animate-pulse rounded-3xl border border-white/10 bg-slate-900/60" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-[18%] h-48 w-48 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[10%] top-[52%] h-48 w-48 rounded-full bg-blue-600/20 blur-[160px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="space-y-3">
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
            OSINT toolset
          </Badge>
          <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
            Rapid lookups with safeguards
          </h1>
          <p className="text-base text-slate-400">
            Demo endpoints with limited usage. Upgrade to unlock higher rate limits and advanced correlation.
          </p>
        </div>

        {!isPaidUser && (
          <div className="mt-6 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-300 backdrop-blur-xl">
            <span>Free usage left: {Math.max(0, 4 - usageCount)} / 4</span>
            <Button
              variant="outline"
              className="rounded-full border-white/20 text-cyan-200 hover:bg-white/10"
              onClick={() => navigate("/pricing")}
            >
              View plans
            </Button>
          </div>
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((section) => (
            <Motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-white/10 bg-slate-900/70 backdrop-blur-xl">
                <CardHeader className="gap-4">
                  <div className="flex size-11 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-200">
                    <section.icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg text-slate-100">
                    {section.title}
                  </CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <input
                    value={section.value}
                    onChange={(e) => section.onChange(e.target.value)}
                    placeholder={section.placeholder}
                    className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
                  />
                  <Button
                    className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 hover:from-cyan-400 hover:to-blue-500"
                    onClick={() =>
                      isSignedIn ? section.onLookup() : navigate("/login")
                    }
                    disabled={section.loading}
                  >
                    {section.loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Fetching
                      </>
                    ) : (
                      <>
                        <Zap className="size-4" />
                        Lookup
                      </>
                    )}
                  </Button>
                  {section.result && (
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      {section.render()}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Motion.div>
          ))}
        </div>

        {isPaidUser && (
          <div className="mt-10 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-200 backdrop-blur-xl">
            <ShieldCheck className="size-5 text-cyan-300" />
            {isAdmin ? (
              <span>
                Admin access{adminName ? ` granted to ${adminName}` : ""}.{" "}
                {formattedExpiry
                  ? `Unlimited OSINT usage is active until ${formattedExpiry}.`
                  : "Unlimited OSINT usage is permanently enabled."}
                {isDefaultAdmin
                  ? " You are set as the default admin contact."
                  : ""}
              </span>
            ) : (
              <span>
                Premium features unlocked.{" "}
                {planType
                  ? `Your ${planLabel.toLowerCase()} plan is active${
                      formattedExpiry ? ` until ${formattedExpiry}` : ""
                    }.`
                  : "Your plan is active with premium limits."}{" "}
                Enjoy priority lookups and support.
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default OsintAndAI;
