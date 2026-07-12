import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ClipboardList, FileText, Handshake, Bookmark, Info } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { supabase, supabaseEnabled } from "@/lib/supabase";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account | IOO PRO" },
      {
        name: "description",
        content:
          "Sign in or create an IOO PRO account to manage your review list, quote history, saved applications, and partner status.",
      },
    ],
  }),
  component: AccountPage,
});

const BENEFITS = [
  { icon: ClipboardList, title: "Review list", body: "Save series and models across sessions for engineering review." },
  { icon: FileText, title: "Quote history", body: "See past engineering intakes and their reference IDs." },
  { icon: Handshake, title: "Partner status", body: "Track your organization's partner review status with IOO." },
  { icon: Bookmark, title: "Saved applications", body: "Reuse application context — FOV, WD, defect class — across new requests." },
] as const;

type Mode = "signin" | "signup";
type Method = "password" | "magic";

function AccountPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [method, setMethod] = useState<Method>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "ok" | "err" | "info"; text: string } | null>(
    null,
  );
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const authAvailable = supabaseEnabled && !!supabase;

  useEffect(() => {
    if (!authAvailable || !supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, [authAvailable]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    if (!authAvailable || !supabase) {
      setMessage({
        tone: "info",
        text: "Account sign-in is not configured in this environment. Contact IOO to enable your account.",
      });
      return;
    }
    setBusy(true);
    try {
      if (method === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin + "/account" },
        });
        if (error) throw error;
        setMessage({ tone: "ok", text: "Check your inbox for a sign-in link." });
      } else if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage({ tone: "ok", text: "Signed in." });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/account" },
        });
        if (error) throw error;
        setMessage({
          tone: "ok",
          text: "Account created. Check your inbox to confirm your email.",
        });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Sign-in failed. Please try again.";
      setMessage({ tone: "err", text: msg });
    } finally {
      setBusy(false);
    }
  }

  async function onSignOut() {
    if (!authAvailable || !supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setMessage({ tone: "info", text: "Signed out." });
  }

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Account"
        title="Sign in to IOO PRO"
        description="An account gives you continuity for your review list, engineering intake history, and partner status. No pricing, inventory, or approval decisions are made through the account interface."
      />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-6">
        {/* Left: benefits */}
        <section className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber">
            What an account is for
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="min-w-0 rounded border border-border bg-card p-4"
                >
                  <Icon className="h-5 w-5 shrink-0 text-amber" />
                  <div className="mt-2 break-words text-sm font-semibold text-navy">
                    {b.title}
                  </div>
                  <p className="mt-1 break-words text-xs text-muted-foreground">{b.body}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 break-words text-xs text-muted-foreground">
            Accounts do not grant access to pricing, inventory, order status, warranty, or
            dispatch timing. All commercial commitments are confirmed manually by IOO.
          </p>
        </section>

        {/* Right: auth panel */}
        <aside className="min-w-0 rounded border border-border bg-surface p-5">
          {!authAvailable ? (
            <div className="flex min-w-0 items-start gap-2 rounded border border-amber/50 bg-amber/10 p-3 text-xs text-amber">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="min-w-0 break-words">
                Account sign-in is not configured in this preview environment. The interface below
                is disabled. Contact IOO to enable your account.
              </span>
            </div>
          ) : userEmail ? (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber">
                Signed in
              </div>
              <div className="mt-1 break-words text-sm font-semibold text-navy">
                {userEmail}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to="/cart"
                  className="rounded border border-navy px-3 py-2 text-center text-xs font-semibold text-navy hover:bg-navy/5"
                >
                  Open review list
                </Link>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="rounded bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground hover:bg-navy/90"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex min-w-0 rounded border border-border bg-background p-1 text-xs">
                {(["signin", "signup"] as Mode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`flex-1 rounded px-3 py-1.5 font-semibold ${
                      mode === m
                        ? "bg-navy text-navy-foreground"
                        : "text-navy hover:bg-secondary"
                    }`}
                  >
                    {m === "signin" ? "Sign in" : "Create account"}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                {(["password", "magic"] as Method[]).map((mth) => (
                  <button
                    key={mth}
                    type="button"
                    onClick={() => setMethod(mth)}
                    disabled={!authAvailable}
                    className={`rounded border px-2 py-1 font-semibold ${
                      method === mth
                        ? "border-navy bg-navy text-navy-foreground"
                        : "border-border text-navy hover:bg-secondary"
                    }`}
                  >
                    {mth === "password" ? "Password" : "Magic link"}
                  </button>
                ))}
              </div>

              <form onSubmit={onSubmit} className="mt-4 space-y-3" noValidate>
                <label className="block">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
                    Work email
                  </div>
                  <input
                    type="email"
                    required
                    disabled={!authAvailable}
                    value={email}
                    onChange={(e) => setEmail(e.currentTarget.value)}
                    className="w-full rounded border border-input bg-background px-2.5 py-2 text-sm focus:border-navy focus:outline-none disabled:opacity-60"
                    placeholder="you@company.com"
                  />
                </label>
                {method === "password" ? (
                  <label className="block">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
                      Password
                    </div>
                    <input
                      type="password"
                      required
                      disabled={!authAvailable}
                      value={password}
                      onChange={(e) => setPassword(e.currentTarget.value)}
                      className="w-full rounded border border-input bg-background px-2.5 py-2 text-sm focus:border-navy focus:outline-none disabled:opacity-60"
                      placeholder={mode === "signup" ? "Choose a password" : "Your password"}
                      minLength={8}
                    />
                  </label>
                ) : null}

                {message ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded border px-3 py-2 text-xs ${
                      message.tone === "ok"
                        ? "border-navy/40 bg-navy/5 text-navy"
                        : message.tone === "err"
                          ? "border-destructive/40 bg-destructive/5 text-destructive"
                          : "border-amber/40 bg-amber/10 text-amber"
                    }`}
                  >
                    {message.text}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={busy || !authAvailable}
                  className="w-full rounded bg-amber px-3 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90 disabled:opacity-60"
                >
                  {busy
                    ? "Working…"
                    : method === "magic"
                      ? "Send magic link"
                      : mode === "signin"
                        ? "Sign in"
                        : "Create account"}
                </button>
              </form>
            </>
          )}

          <p className="mt-4 break-words text-[11px] text-muted-foreground">
            By continuing you agree to allow IOO to contact you about your engineering intake.
          </p>
        </aside>
      </div>
    </div>
  );
}
