import { createFileRoute } from "@tanstack/react-router";
import { REWARDS, purchaseExample } from "@/data/rewards";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/rewards")({
  head: () =>
    pageMeta({
      title: "Rewards | WOLAB",
      description:
        "WOLAB points: 200 points equal one US dollar. Earn 10 points per dollar of the discounted price, refer a member, or choose how you buy.",
      path: "/rewards",
    }),
  component: RewardsPage,
});

function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function points(amount: number): string {
  return `${amount.toLocaleString("en-US")} points`;
}

function RewardsPage() {
  const example = purchaseExample();
  const ways = [
    {
      title: "Discounted price",
      pay: usd(example.discountedPriceUsd),
      detail: `Earn ${points(example.discountPoints)}, which is ${REWARDS.pointsPerDiscountedDollar} points for each ${usd(1)} of the discounted price.`,
      total: points(example.discountPoints),
    },
    {
      title: "List price",
      pay: usd(example.listPriceUsd),
      detail: `Earn the same ${points(example.discountPoints)}, plus ${REWARDS.listPriceGapShareBps / 100}% of the ${usd(example.gapUsd)} gap. That gap award is ${usd(example.gapUsd * REWARDS.listPriceGapShareBps / 10000)}, or ${points(example.gapPoints)}.`,
      total: points(example.listPoints),
    },
    {
      title: "List price, plus extra",
      pay: usd(example.listPriceUsd + example.extraUsd),
      detail: `The same ${points(example.listPoints)} from the list-price choice, plus ${points(example.extraPoints)} for an extra ${usd(example.extraUsd)}. Extra prepaid amount converts at ${REWARDS.pointsPerUsd} points per ${usd(1)}, and is capped at ${REWARDS.extraPrepaidCapBps / 100}% of that product's list price.`,
      total: points(example.listPlusExtraPoints),
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">REWARDS</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Rewards program
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        One balance. {points(1000)} equal {usd(REWARDS.dollarsPerThousandPoints)}, which is{" "}
        {REWARDS.pointsPerUsd} points per {usd(1)}. Earned points and prepaid points spend at that
        same rate.
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Points belong to the person who places the order. There is no company account. Please follow
        your own company's policy on rewards. You can ask which company name appears on the receipt
        or invoice, and you can add a PO number. WOLAB still sells by quote. There is no cart and no
        card payment on this site.
      </p>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Ways to earn</h2>
        <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
          <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-lg font-medium">Spend at the discounted price</span>
            <span className="font-mono text-sm text-muted">
              {REWARDS.pointsPerDiscountedDollar} points per {usd(1)}
            </span>
          </li>
          <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-lg font-medium">Refer a new member</span>
            <span className="font-mono text-sm text-muted">
              {points(REWARDS.referralPointsReferrer)} each
            </span>
          </li>
        </ul>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Spend points are calculated on the discounted product price, not on tax or shipping,
          including when you pay the list price instead. A referral pays {points(REWARDS.referralPointsReferrer)} to you and{" "}
          {points(REWARDS.referralPointsNewMember)} to the new member once they confirm their email.
          No purchase is required.
        </p>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Three ways to buy</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Worked example, not a listed product: list price {usd(example.listPriceUsd)}, discount{" "}
          {REWARDS.exampleDiscountBps / 100}%, discounted price {usd(example.discountedPriceUsd)}.
          The extra in the third choice is invoiced with the product. It is not a separate stored-value
          line.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {ways.map((way) => (
            <div key={way.title} className="border border-line p-6">
              <h3 className="text-xl font-semibold">{way.title}</h3>
              <p className="mt-2 font-mono text-sm text-navy">Pay {way.pay}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{way.detail}</p>
              <p className="mt-4 text-lg font-semibold">Total {way.total}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Monthly specials</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          No monthly specials are listed yet. When one is offered, a few lenses or lights are
          redeemable for half the regular point price.
        </p>
        <div className="mt-6 max-w-2xl border border-line bg-wash p-6">
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">EXAMPLE ONLY</p>
          <p className="mt-3 text-base leading-relaxed text-ink">
            An item worth {usd(example.catalogItemUsd)} is {points(example.catalogItemPoints)} at the
            regular rate, or {points(example.monthlySpecialPoints)} as a monthly special. This is not
            an item for sale.
          </p>
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Applying points to an order</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          {REWARDS.pointsPerUsd} points equal {usd(1)}. Purchased points and earned points use this
          same rate. Points apply from {points(1000)}, in steps of {REWARDS.pointsPerUsd}.
        </p>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Year-end invitation</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Members with a qualifying balance of earned points may be invited, by a link sent only to
          them, to redeem Amazon gift cards. Prepaid amounts cannot be converted to gift cards.
        </p>
      </section>
    </article>
  );
}
