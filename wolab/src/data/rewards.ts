/**
 * Rewards figures. Null values are placeholders until the amounts are confirmed.
 * They are not shown as a final number on the site.
 */
export const REWARDS = {
  createAccountPoints: 100,
  dailyCheckInPoints: 1,
  birthdayInfoPoints: 10,
  birthdayRewardPoints: 100,
  subscribePoints: 10,
  /** One point for each block of spend. */
  pointsPerSpendBlock: 1,
  spendBlockUsd: 100,
  /** Redeem rate: this many points equal one US dollar off. */
  pointsPerUsd: 10,
  /** Minimum order, in US dollars, before points can be redeemed. */
  minimumRedeemOrderUsd: 50,
  /** Points the referrer earns. Null until the amount is set. */
  referralPointsReferrer: null as number | null,
  /** Points the new member earns. Null until the amount is set. */
  referralPointsNewMember: null as number | null,
  /**
   * Extra points earned by paying the undiscounted price instead of taking
   * a discount. Null until the amount is set.
   */
  fullPriceBonusPoints: null as number | null,
};
