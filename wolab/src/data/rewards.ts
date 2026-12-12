/**
 * Decided rewards rates. Account, birthday, and subscribe awards are not
 * here: those amounts are not set, so the public page does not list them.
 *
 * Base rate: 1,000 points equal 5 US dollars, which is 200 points per 1 US dollar.
 * Spend points are 10 per 1 US dollar of the discounted product price.
 */
export const REWARDS = {
  /** Points that equal one US dollar at checkout and in the catalog. */
  pointsPerUsd: 200,
  /** Face value of 1,000 points, in US dollars. */
  dollarsPerThousandPoints: 5,
  /** Points earned per 1 US dollar of the discounted product price. */
  pointsPerDiscountedDollar: 10,
  /** Each side, after the new member verifies a business email. No purchase. */
  signupReferralPointsEach: 2000,
  /** Referrer, after the referred company's first qualifying order. */
  qualifiedReferralReferrerPoints: 10000,
  /** One-time bonus for the new customer on that first qualifying order. */
  qualifiedReferralNewMemberPoints: 5000,
  /** Minimum product subtotal, excluding tax and shipping, in US dollars. */
  qualifiedOrderMinimumUsd: 300,
  qualifiedReturnWindowDays: 30,
  /** Referral points, per person, per calendar year. */
  referralYearlyCapPoints: 500000,
  referralMilestones: [
    { qualifiedCount: 3, bonusPoints: 20000 },
    { qualifiedCount: 10, bonusPoints: 100000 },
    { qualifiedCount: 25, bonusPoints: 400000 },
  ],
  /**
   * Share of the list-price gap (list minus discounted price) awarded as
   * points, converted at pointsPerUsd. 7000 means 70%.
   */
  listPriceGapShareBps: 7000,
  /**
   * Cap on the extra prepaid amount, as a share of that product's list price.
   * 2000 means 20%.
   */
  extraPrepaidCapBps: 2000,
  /** Worked example only. Not a published product price. */
  exampleListPriceUsd: 500,
  /** 2000 means the example discount is 20%. */
  exampleDiscountBps: 2000,
  /** Extra prepaid amount in the worked example. It sits on the 20% cap. */
  exampleExtraPrepaidUsd: 100,
  /** Illustration of the catalog rate. Not an item for sale. */
  exampleCatalogItemUsd: 100,
  /** Monthly specials cost this share of the regular point price. 5000 means half. */
  monthlySpecialShareBps: 5000,
} as const;

export type PurchaseExample = {
  listPriceUsd: number;
  discountedPriceUsd: number;
  gapUsd: number;
  discountPoints: number;
  gapPoints: number;
  listPoints: number;
  extraUsd: number;
  extraCapUsd: number;
  extraPoints: number;
  listPlusExtraPoints: number;
  catalogItemUsd: number;
  catalogItemPoints: number;
  monthlySpecialPoints: number;
};

function shareOf(amount: number, bps: number): number {
  return Math.round((amount * bps) / 10000);
}

/** The published worked example: list price 500 US dollars, with a 20% discount. */
export function purchaseExample(): PurchaseExample {
  const listPriceUsd = REWARDS.exampleListPriceUsd;
  const gapUsd = shareOf(listPriceUsd, REWARDS.exampleDiscountBps);
  const discountedPriceUsd = listPriceUsd - gapUsd;
  const discountPoints = discountedPriceUsd * REWARDS.pointsPerDiscountedDollar;
  const gapPoints = shareOf(gapUsd, REWARDS.listPriceGapShareBps) * REWARDS.pointsPerUsd;
  const extraCapUsd = shareOf(listPriceUsd, REWARDS.extraPrepaidCapBps);
  const extraUsd = REWARDS.exampleExtraPrepaidUsd;
  const extraPoints = extraUsd * REWARDS.pointsPerUsd;
  const catalogItemUsd = REWARDS.exampleCatalogItemUsd;
  const catalogItemPoints = catalogItemUsd * REWARDS.pointsPerUsd;
  return {
    listPriceUsd,
    discountedPriceUsd,
    gapUsd,
    discountPoints,
    gapPoints,
    listPoints: discountPoints + gapPoints,
    extraUsd,
    extraCapUsd,
    extraPoints,
    listPlusExtraPoints: discountPoints + gapPoints + extraPoints,
    catalogItemUsd,
    catalogItemPoints,
    monthlySpecialPoints: shareOf(catalogItemPoints, REWARDS.monthlySpecialShareBps),
  };
}
