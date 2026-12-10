import { createFileRoute } from "@tanstack/react-router";
import { REWARDS } from "@/data/rewards";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/rewards")({
  head: () =>
    pageMeta({
      title: "Rewards | WOLAB",
      description:
        "How WOLAB points are earned and redeemed, including referrals and the choice between a discount and extra points.",
      path: "/rewards",
    }),
  component: RewardsPage,
});

function usd(amount: number): string {
  return `$${amount}`;
}

function pointsLabel(value: number | null): string {
  if (value == null) return "Amount to be confirmed";
  return `${value} points`;
}

function RewardsPage() {
  const earn = [
    { title: "Create an account", detail: `${REWARDS.createAccountPoints} points` },
    { title: "Daily check-in", detail: `${REWARDS.dailyCheckInPoints} point per day` },
    { title: "Complete your birthday information", detail: `${REWARDS.birthdayInfoPoints} points` },
    { title: "Birthday reward", detail: `${REWARDS.birthdayRewardPoints} points` },
    { title: "Subscribe", detail: `${REWARDS.subscribePoints} points` },
    {
      title: "Place an order",
      detail: `${REWARDS.pointsPerSpendBlock} point for every ${usd(REWARDS.spendBlockUsd)} spent`,
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">REWARDS</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Rewards program
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Earn points, then redeem them on a later order. WOLAB does not have customer accounts or
        checkout yet. This page is the program. Quotes stay the way to buy.
      </p>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Ways to earn</h2>
        <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
          {earn.map((item) => (
            <li key={item.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-lg font-medium">{item.title}</span>
              <span className="font-mono text-sm text-muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Ways to redeem</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          {REWARDS.pointsPerUsd} points equal {usd(1)} off. Points apply on orders over{" "}
          {usd(REWARDS.minimumRedeemOrderUsd)}.
        </p>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Referrals</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          When a new member joins with your referral, you and the new member both earn points.
        </p>
        <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
          <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-lg font-medium">Referrer</span>
            <span className="font-mono text-sm text-muted">{pointsLabel(REWARDS.referralPointsReferrer)}</span>
          </li>
          <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-lg font-medium">New member</span>
            <span className="font-mono text-sm text-muted">{pointsLabel(REWARDS.referralPointsNewMember)}</span>
          </li>
        </ul>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Two ways to buy</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          At purchase, choose one. The choice is stored with the order. There is no payment
          processing on this site.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="border border-line p-6">
            <h3 className="text-xl font-semibold">Discounted price</h3>
            <p className="mt-3 text-muted">
              Take the discounted price. This choice does not earn the extra points.
            </p>
          </div>
          <div className="border border-line p-6">
            <h3 className="text-xl font-semibold">Best available price, plus points</h3>
            <p className="mt-3 text-muted">
              Pay the best available price, with no discount, and earn extra points. Extra points:{" "}
              {pointsLabel(REWARDS.fullPriceBonusPoints)}.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
