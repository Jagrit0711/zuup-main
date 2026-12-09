import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, ShieldCheck, ArrowRight, Fingerprint, UserCheck, AlertCircle, Loader2 } from "lucide-react";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../integrations/supabase/client";

const AUTH_ORIGIN = "https://auth.zuup.dev";

interface KycStatusData {
  verified: boolean;
  verified_name?: string | null;
  masked_aadhaar?: string | null;
  verified_at?: string | null;
}

const Join = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [kycData, setKycData] = useState<KycStatusData | null>(null);

  const kycSession = searchParams.get("kyc_session") || searchParams.get("session_id") || "";
  const kycStatusParam = searchParams.get("kyc_status") || "";
  const kycNameParam = searchParams.get("kyc_name") || "";

  useEffect(() => {
    let active = true;
    const urlError = searchParams.get("auth_error") || searchParams.get("error");
    if (urlError) setError(urlError);

    (async () => {
      try {
        const code = searchParams.get("code");
        const directToken = searchParams.get("token");

        if (code) {
          const res = await fetch(`${AUTH_ORIGIN}/api/oauth/token`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              code,
              client_id: "zuupjoin",
              redirect_uri: `${window.location.origin}/join`,
            }),
          });
          const data = await res.json();
          if (!res.ok || !data.access_token) {
            throw new Error(data.message || data.error || "Could not complete Zuup sign-in");
          }
          await supabase.auth.setSession({
            access_token: data.access_token,
            refresh_token: data.refresh_token || data.access_token,
          });
          const next = new URLSearchParams(searchParams);
          next.delete("code");
          setSearchParams(next, { replace: true });
        } else if (directToken) {
          await supabase.auth.setSession({
            access_token: directToken,
            refresh_token: directToken,
          });
          const next = new URLSearchParams(searchParams);
          next.delete("token");
          setSearchParams(next, { replace: true });
        }

        const { data: sessionRes } = await supabase.auth.getSession();
        if (!active) return;

        const sess = sessionRes.session;
        if (sess?.access_token) {
          setAccessToken(sess.access_token);
          setUserEmail(sess.user?.email || null);

          const statusRes = await fetch(`${AUTH_ORIGIN}/api/kyc/status`, {
            headers: { Authorization: `Bearer ${sess.access_token}` },
          });
          if (statusRes.ok && active) {
            const statusJson = (await statusRes.json()) as KycStatusData;
            setKycData(statusJson);
          }
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Failed to load onboarding state");
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [searchParams, setSearchParams]);

  const isVerified = Boolean(kycData?.verified) || kycStatusParam === "verified";
  const currentStep = isVerified ? 3 : accessToken ? 2 : 1;

  const startKyc = async () => {
    if (!accessToken) {
      window.location.href = `${AUTH_ORIGIN}/join${kycSession ? `?kyc_session=${encodeURIComponent(kycSession)}` : ""}`;
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${AUTH_ORIGIN}/api/kyc/initiate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(
          kycSession
            ? { session_id: kycSession }
            : { redirect_uri: `${window.location.origin}/join` },
        ),
      });
      const data = await res.json();
      if (!res.ok || !data.authorize_url) {
        throw new Error(data.error || "Could not launch DigiLocker MeriPehchaan verification");
      }
      window.location.href = data.authorize_url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification start failed");
      setBusy(false);
    }
  };

  const loginHref = `${AUTH_ORIGIN}/login?client_id=zuupjoin&redirect_uri=${encodeURIComponent(
    `${typeof window !== "undefined" ? window.location.origin : "https://zuup.dev"}/join${kycSession ? `?kyc_session=${encodeURIComponent(kycSession)}` : ""}`,
  )}`;

  const signupPortalHref = `${AUTH_ORIGIN}/join${kycSession ? `?kyc_session=${encodeURIComponent(kycSession)}` : ""}`;

  return (
    <>
      <SEO
        title="Join Zuup — Member Onboarding & Aadhaar KYC"
        description="Create your verified Zuup membership with FIDO2 Passkeys and DigiLocker MeriPehchaan Aadhaar verification."
        path="/join"
      />
      <div className="min-h-[100dvh] bg-[#09090b] text-zinc-100 flex flex-col">
        <Navbar />
        <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 max-w-5xl w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                MeriPehchaan · Aadhaar PKCE
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-none text-white">
                Join the Zuup Network.
              </h1>
              <p className="text-zinc-400 text-base leading-relaxed">
                Complete one verified identity setup for Code Studio, Validate, Events, People, and Clubs—secured by DigiLocker Aadhaar verification and hardware Passkeys.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { n: "01", title: "Zuup Identity Account", desc: "Sign up with Google, Passkey, OTP, or Email" },
                  { n: "02", title: "Aadhaar KYC via MeriPehchaan", desc: "Instant DigiLocker OAuth PKCE verification" },
                  { n: "03", title: "Verified Member Access", desc: "Unified credentials across every *.zuup.dev app" },
                ].map((step, idx) => {
                  const stepNum = idx + 1;
                  const done = currentStep > stepNum || (stepNum === 3 && isVerified);
                  const active = currentStep === stepNum;
                  return (
                    <div
                      key={step.n}
                      className={`p-4 rounded-lg border transition-colors ${
                        done || active
                          ? "border-emerald-500/40 bg-emerald-500/[0.06]"
                          : "border-white/10 bg-[#111114]"
                      }`}
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                        Step {step.n} {done ? "· Verified" : active ? "· Current" : ""}
                      </div>
                      <div className="text-sm font-semibold text-white mt-0.5">{step.title}</div>
                      <div className="text-xs text-zinc-400 mt-1">{step.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8 shadow-2xl">
                {loading ? (
                  <div className="py-14 flex flex-col items-center justify-center text-zinc-400 gap-3">
                    <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
                    <span className="text-sm font-mono">Checking Zuup session...</span>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {error && (
                      <div className="p-3.5 rounded-lg border border-red-500/35 bg-red-500/10 text-red-200 text-sm flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{error}</span>
                      </div>
                    )}

                    {isVerified ? (
                      <div className="space-y-6">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                            <CheckCircle2 className="w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold text-white">
                              Welcome, {kycData?.verified_name || kycNameParam || userEmail || "Verified Member"}
                            </h2>
                            <p className="text-xs text-zinc-400 font-mono">Aadhaar Identity Verified via MeriPehchaan</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="p-3.5 rounded-lg bg-[#09090b] border border-white/10">
                            <div className="text-[11px] font-mono text-zinc-500 uppercase">Email</div>
                            <div className="text-sm font-mono text-zinc-200 mt-1 truncate">{userEmail || "Authenticated"}</div>
                          </div>
                          <div className="p-3.5 rounded-lg bg-[#09090b] border border-white/10">
                            <div className="text-[11px] font-mono text-zinc-500 uppercase">Masked Aadhaar</div>
                            <div className="text-sm font-mono text-emerald-400 mt-1">
                              {kycData?.masked_aadhaar || "XXXX-XXXX-VERIFIED"}
                            </div>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 pt-2">
                          <a
                            href={`${AUTH_ORIGIN}/account`}
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
                          >
                            <Fingerprint className="w-4 h-4" /> Set Up Passkey
                          </a>
                          <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 bg-zinc-900 text-white font-semibold text-sm hover:bg-zinc-800 transition-colors"
                          >
                            Explore Zuup <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    ) : accessToken ? (
                      <div className="space-y-6">
                        <div>
                          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Step 02 · Citizen KYC</div>
                          <h2 className="text-2xl font-bold text-white mt-1">Verify Aadhaar via MeriPehchaan</h2>
                          <p className="text-sm text-zinc-400 mt-2">
                            Signed in as <span className="font-mono text-zinc-200">{userEmail}</span>. Authorize DigiLocker to complete your membership.
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-[#09090b] border border-white/10 text-xs text-zinc-400 space-y-1.5">
                          <div className="text-zinc-200 font-medium">Data requested via PKCE consent:</div>
                          <div>• Full Legal Name &amp; Date of Birth</div>
                          <div>• Masked Aadhaar Verification Reference</div>
                          <div>• Verified Email / Communication Profile</div>
                        </div>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={startKyc}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 transition-colors disabled:opacity-60"
                        >
                          {busy ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Redirecting to MeriPehchaan...
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-4 h-4" /> Verify Aadhaar with DigiLocker
                            </>
                          )}
                        </button>

                        <div className="flex items-center justify-between text-xs text-zinc-500 pt-2">
                          <a href={signupPortalHref} className="hover:text-zinc-300 underline">
                            Open on auth.zuup.dev
                          </a>
                          <button
                            type="button"
                            onClick={async () => {
                              await supabase.auth.signOut();
                              setAccessToken(null);
                              setUserEmail(null);
                            }}
                            className="hover:text-zinc-300"
                          >
                            Use a different account
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div>
                          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Step 01 · Identity</div>
                          <h2 className="text-2xl font-bold text-white mt-1">Start Verified Onboarding</h2>
                          <p className="text-sm text-zinc-400 mt-2">
                            Create your Zuup member account (or sign in with Google, Email, or Passkey) and complete MeriPehchaan Aadhaar verification.
                          </p>
                        </div>

                        <div className="grid gap-3">
                          <a
                            href={signupPortalHref}
                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
                          >
                            Create Account &amp; Verify Aadhaar <ArrowRight className="w-4 h-4" />
                          </a>
                          <a
                            href={loginHref}
                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-zinc-900 text-white font-semibold text-sm hover:bg-zinc-800 transition-colors"
                          >
                            Already have a Zuup account? Sign In
                          </a>
                        </div>

                        <div className="p-4 rounded-lg bg-[#09090b] border border-white/10 text-xs text-zinc-400 flex items-center justify-between gap-4">
                          <span>Hosted securely at <span className="font-mono text-zinc-200">auth.zuup.dev</span> with Cloudflare Turnstile</span>
                          <span className="font-mono text-emerald-400 shrink-0">PKCE 2.0</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Join;
