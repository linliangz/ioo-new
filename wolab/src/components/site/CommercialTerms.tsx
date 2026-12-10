import { LEAD_TIME, WARRANTY } from "@/data/commercial";

export function CommercialTerms() {
  return (
    <p className="text-base text-ink">
      Lead time: {LEAD_TIME}. {WARRANTY}.
    </p>
  );
}
