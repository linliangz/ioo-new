import { createFileRoute } from "@tanstack/react-router";
import { REWARDS, purchaseExample } from "@/data/rewards";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/rewards")({
  head: () =>
    pageMeta({
      title: "Rewards terms | WOLAB",
      description: "Terms of the WOLAB points program, for members who take part.",
      path: "/rewards",
      index: false,
    }),
  component: RewardsTerms,
});

function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function points(amount: number): string {
  return `${amount.toLocaleString("en-US")} points`;
}

function RewardsTerms() {
  const example = purchaseExample();
  const choices = [
    {
      title: "Discounted price",
      body: `Pay ${usd(example.discountedPriceUsd)}. Earn ${points(example.discountPoints)}: ${REWARDS.pointsPerDiscountedDollar} points for each ${usd(1)} of the discounted price.`,
    },
    {
      title: "List price",
      body: `Pay ${usd(example.listPriceUsd)}. Earn the same ${points(example.discountPoints)}, plus ${REWARDS.listPriceGapShareBps / 100}% of the ${usd(example.gapUsd)} gap. That share is ${usd(example.gapUsd * REWARDS.listPriceGapShareBps / 10000)}, or ${points(example.gapPoints)}. Total ${points(example.listPoints)}.`,
    },
    {
      title: "List price plus an extra amount",
      body: `Pay ${usd(example.listPriceUsd + example.extraUsd)}. The list-price choice still earns ${points(example.listPoints)}. An extra ${usd(example.extraUsd)} converts at ${REWARDS.pointsPerUsd} points per ${usd(1)}, which is ${points(example.extraPoints)}. Total ${points(example.listPlusExtraPoints)}. The extra is capped at ${REWARDS.extraPrepaidCapBps / 100}% of that product's list price and is invoiced with the product, not as its own line.`,
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">Rewards terms</h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        These terms describe the points program. They apply only if you take part. A quote does not
        depend on them, and the site does not take card payment.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">1. Rate</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          {points(1000)} equal {usd(REWARDS.dollarsPerThousandPoints)}, which is {REWARDS.pointsPerUsd}{" "}
          points per {usd(1)}. Earned points and prepaid points spend at that same rate.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">2. Whose points they are</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          Points belong to the person who places the order. There is no company account. Please
          follow your own company's policy. You may ask which company name appears on the receipt or
          invoice, and you may add a PO number.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">3. Earning</h2>
        <ul className="mt-3 list-disc space-y-3 pl-5 text-base leading-relaxed text-ink">
          <li>
            Spend earns {REWARDS.pointsPerDiscountedDollar} points per {usd(1)} of the discounted
            product price. Tax and shipping are not included. The discounted price is the base even
            when you pay the list price instead.
          </li>
          <li>
            A referral pays {points(REWARDS.referralPointsReferrer)} to the referrer and{" "}
            {points(REWARDS.referralPointsNewMember)} to the new member once the new member confirms
            their email. No purchase is required.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">4. Purchase choices</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          At purchase you choose one of the three options below. The figures are an illustration,
          not a listed product: list price {usd(example.listPriceUsd)}, discount{" "}
          {REWARDS.exampleDiscountBps / 100}%, discounted price {usd(example.discountedPriceUsd)}.
        </p>
        <ol className="mt-4 list-decimal space-y-4 pl-5 text-base leading-relaxed text-ink">
          {choices.map((choice) => (
            <li key={choice.title}>
              <span className="font-medium">{choice.title}.</span> {choice.body}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">5. Monthly specials</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          No monthly specials are listed. When one is offered, a few lenses or lights can be
          redeemed for half the regular point price.
        </p>
        <p className="mt-3 text-base leading-relaxed text-ink">
          Illustration only, not an item for sale: a {usd(example.catalogItemUsd)} value is{" "}
          {points(example.catalogItemPoints)} at the regular rate, or {points(example.monthlySpecialPoints)}{" "}
          as a monthly special.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">6. Applying points to an order</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          {REWARDS.pointsPerUsd} points equal {usd(1)}. Purchased points and earned points use this
          same rate. Points apply from {points(1000)}, in steps of {REWARDS.pointsPerUsd}.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">7. Year-end invitation</h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          Members with a qualifying balance of earned points may be invited, by a link sent only to
          them, to redeem Amazon gift cards. Prepaid amounts cannot be converted to gift cards.
        </p>
      </section>
    </article>
  );
}
