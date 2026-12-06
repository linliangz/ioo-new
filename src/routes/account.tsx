import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ClipboardList,
  FileText,
  Handshake,
  Bookmark,
  Lock,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { supabase, supabaseEnabled } from "@/lib/supabase";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account | IOO PRO" },
      {
        name: "description",
        content:
          "IOO PRO accounts are in private beta. Use Request Quote or the Review List to work with IOO engineering today.",
      },
    ],
  }),
  component: AccountPage,
});

const BENEFITS = [
  {
    icon: ClipboardList,
    title: "Review list",
    body: "Save series and models across sessions for engineering review.",
  },
  {
    icon: FileText,
    title: "Quote history",
    body: "See past engineering intakes and their reference IDs in one place.",
  },
  {
    icon: Handshake,
    title: "Partner status",
    body: "Track your organization's partner review status with IOO.",
  },
  {
    icon: Bookmark,
    title: "Saved applications",
    body: "Reuse application context — FOV, WD, defect class — across new requests.",
  },
] as const;

function AccountPage() {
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

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Account"
        title="IOO PRO account access"
        description="Accounts give continuity for your review list, engineering intake history, and partner status. All commercial commitments are confirmed manually by IOO."
      />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-6">
        {/* Left: benefits */}
        <section className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber">
            What an account will include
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
                  <p className="mt-1 break-words text-xs text-muted-foreground">
                    {b.body}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 break-words text-xs text-muted-foreground">
            Accounts will not grant automatic access to pricing, inventory, order status, warranty,
            or dispatch timing. All commercial commitments are confirmed manually by IOO.
          </p>
        </section>

        {/* Right: private beta panel */}
        <aside className="min-w-0 rounded border border-border bg-surface p-5">
          {authAvailable && userEmail ? (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber">
                Signed in
              </div>
              <div className="mt-1 break-words text-sm font-semibold text-navy">
                {userEmail}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Your account dashboard (review list, quote history, saved applications) is being
                rolled out during the private beta.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to="/quote"
                  className="rounded border border-navy px-3 py-2 text-center text-xs font-semibold text-navy hover:bg-navy/5"
                >
                  Request a quote
                </Link>
                <button
                  type="button"
                  onClick={() => supabase?.auth.signOut()}
                  className="rounded bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground hover:bg-navy/90"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex min-w-0 items-start gap-2 rounded border border-amber/40 bg-amber/10 p-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber">
                    Private beta
                  </div>
                  <p className="mt-1 break-words text-xs text-amber">
                    Account access is in private beta. Public sign-in is not open yet.
                  </p>
                </div>
              </div>

              <p className="mt-4 break-words text-sm text-foreground/90">
                In the meantime, you can already work with IOO engineering:
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  to="/quote"
                  className="inline-flex items-center justify-between gap-2 rounded bg-amber px-3 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
                >
                  <span>Request a quote / review</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/selector"
                  className="inline-flex items-center justify-between gap-2 rounded border border-navy px-3 py-2 text-sm font-semibold text-navy hover:bg-navy/5"
                >
                  <span>Open the AI selector</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-between gap-2 rounded border border-border px-3 py-2 text-sm font-semibold text-navy hover:bg-secondary"
                >
                  <span>Contact IOO for early access</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-4 break-words text-[11px] text-muted-foreground">
                Your engineering intake reference IDs are captured on the quote confirmation
                screen — keep them for follow-up until account history is generally available.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
