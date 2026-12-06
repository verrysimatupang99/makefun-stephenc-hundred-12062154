export interface PitchDraft {
  readonly name: string;
  readonly hook: string;
  readonly coreLoop: string;
  readonly whyReplay: string;
}

export const pitchDraft: PitchDraft = {
  name: "Riverbed Receipts",
  hook:
    "You are a riverboat deckhand, surviving each trip by throwing priceless cargo overboard; each crate becomes a snag, seeds a sandbar or starts a grudge in the river you must run again.",
  coreLoop:
    "In the first 30 seconds, balance the boat with crates, choose medicine or piano in the rapids, heave one overboard, feel the bow lift, then thread the gap as the crate lodges in tomorrow's channel.",
  whyReplay:
    "Each 4-minute run reshuffles cargo, flood levels and contracts on one persistent river: piano crates form snags, medicine draws rescue camps, smashed heirlooms arm the bend. Smart sacrifices shape tomorrow's channel, so the hundredth river is a museum of everything you couldn't afford to keep.",
};
