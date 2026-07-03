import { Friend, TimelineEvent } from "./types";

export const friends: Friend[] = [
  {
    id: "alex",
    name: "Alex",
    type: "Fruit Fly",
    description: "Always makes plans, rarely sticks to them.",
    totalPlans: 45,
    attended: 18,
    cancelled: 15,
    noShow: 12,
    flakeRate: 0.6, // 60% flake (cancelled + no-show / total)
  },
  {
    id: "maya",
    name: "Maya",
    type: "Captain",
    description: "Makes plans and shows up — the reliable anchor.",
    totalPlans: 38,
    attended: 36,
    cancelled: 1,
    noShow: 1,
    flakeRate: 0.05,
  },
  {
    id: "jordan",
    name: "Jordan",
    type: "Golden Retriever",
    description: "Rarely initiates plans, but almost never flakes.",
    totalPlans: 22,
    attended: 20,
    cancelled: 1,
    noShow: 1,
    flakeRate: 0.09,
  },
  {
    id: "sam",
    name: "Sam",
    type: "Bee",
    description: "Plans everything, but often bails at the last minute.",
    totalPlans: 52,
    attended: 26,
    cancelled: 18,
    noShow: 8,
    flakeRate: 0.5,
  },
  {
    id: "taylor",
    name: "Taylor",
    type: "Fruit Fly",
    description: "Enthusiastic RSVPer, unreliable follow-through.",
    totalPlans: 33,
    attended: 13,
    cancelled: 12,
    noShow: 8,
    flakeRate: 0.61,
  },
  {
    id: "casey",
    name: "Casey",
    type: "Captain",
    description: "The group’s logistical glue — shows up 93% of the time.",
    totalPlans: 41,
    attended: 38,
    cancelled: 2,
    noShow: 1,
    flakeRate: 0.07,
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    date: "January 2025",
    headline: "The idea is born",
    details:
      "A group of friends, tired of last‑minute cancellations, sketches a Slack bot that can track RSVPs from calendar invites and emoji reactions.",
  },
  {
    date: "March 2025",
    headline: "Beta launch in 3 group chats",
    details:
      "FlakyScore quietly logs 127 plans across three friend groups. Early patterns emerge: one member accounted for 42% of all no‑shows.",
  },
  {
    date: "June 2025",
    headline: "The four friend types crystallize",
    details:
      "Inspired by comedian Pete Ballmer’s quadrant, the team maps every user to Captain, Bee, Golden Retriever, or Fruit Fly. The data fits eerily well.",
  },
  {
    date: "September 2025",
    headline: "Public Discord bot goes live",
    details:
      "FlakyScore expands to Discord, processing over 1,000 events in the first month. The average weekend plan loses 1.4 people to flaking.",
  },
  {
    date: "January 2026",
    headline: "Privacy‑first design earns trust",
    details:
      "No public leaderboards, no shaming. Only aggregated stats and private DMs keep the peace. Adoption triples.",
  },
  {
    date: "April 2026",
    headline: "Today: 10,000+ groups tracked",
    details:
      "FlakyScore now surfaces patterns that help groups decide who to invite to time‑sensitive events, saving an estimated 230 hours of wasted debate per group per year.",
  },
];
// adjust
// hmm
// fix later
// nudge
// nudge
// fix later
// trying
