"use client";
import { Friend } from "../types";
import { formatPercent } from "../utils";
import FriendName from "./FriendName";

interface ArticleBodyProps {
  friends: Friend[];
  onFriendClick: (id: string) => void;
  selectedFriendIds: string[];
}

export default function ArticleBody({
  friends,
  onFriendClick,
  selectedFriendIds,
}: ArticleBodyProps) {
  const getFriend = (id: string) => friends.find((f) => f.id === id);

  const renderFriendName = (id: string) => {
    const friend = getFriend(id);
    if (!friend) return <span>{id}</span>;
    return (
      <FriendName
        friend={friend}
        isSelected={selectedFriendIds.includes(id)}
        onClick={() => onFriendClick(id)}
      />
    );
  };

  return (
    <article className="prose prose-stone prose-lg max-w-none space-y-8 font-serif text-stone-800 leading-relaxed">
      <p>
        For years, group chats have been the battlefield of logistics. You
        propose a dinner, a hike, a weekend trip. Emoji reactions fly. A
        tentative headcount emerges. Then, one by one, the cancellations roll
        in. By Saturday morning, half the group has evaporated. The wasted
        hours of debate, the rescheduling, the frustration — it’s a collective
        drain that nobody talks about. Until now.
      </p>
      <p>
        FlakyScore is a quiet observer. It’s a Slack and Discord bot that hooks
        into calendar invites and message reactions, silently logging who says
        they’ll come, who bails, and who simply vanishes. It never calls anyone
        out publicly. Instead, it surfaces patterns in private, giving groups
        the data they need to make smarter invitations.
      </p>
      <p>
        The numbers are startling. Across the first 1,000 plans tracked, the
        average weekend gathering lost 1.4 people to last‑minute flaking. One
        group discovered that {renderFriendName("alex")} accounted for 42% of all
        no‑shows, with a flake rate of{" "}
        {formatPercent(getFriend("alex")?.flakeRate ?? 0)}. Another group’s
        anchor, {renderFriendName("maya")}, showed up{" "}
        {formatPercent(
          (getFriend("maya")?.attended ?? 0) / (getFriend("maya")?.totalPlans ?? 1)
        )}{" "}
        of the time, embodying what stand‑up comedian Pete Ballmer calls a
        “Captain.”
      </p>
      <p>
        Ballmer, whose viral quadrant sorted friends by whether they make plans
        and whether they stick to them, unwittingly provided the framework for
        FlakyScore’s classification system. Every user is tagged as one of four
        types: the Captain (makes plans, shows up), the Bee (makes plans,
        flakes), the Golden Retriever (doesn’t plan, but shows up), and the
        Fruit Fly (doesn’t plan, doesn’t show up). The bot’s data shows that
        most groups have a mix, but the Fruit Flies — like{" "}
        {renderFriendName("taylor")} — disproportionately drain energy.
      </p>
      <p>
        By April 2026, FlakyScore had logged over 10,000 friend groups. The
        team behind it, a small collective of engineers tired of their own
        flaky friends, noticed a pattern: groups that actively used the data to
        curate invites for time‑sensitive events (concerts, dinner reservations,
        road trips) reported a 37% drop in wasted coordination time. One
        representative said, “We stopped inviting{" "}
        {renderFriendName("sam")} to anything that required a deposit. It saved
        friendships, honestly.”
      </p>
      <p>
        The bot’s privacy‑first approach is key. There’s no public shame
        leaderboard. Instead, each user gets a private monthly digest: “You
        attended 8 of 10 plans this month. Your reliability score: 80%.” Groups
        see only aggregated trends, like “Weekend plans have a 62% chance of
        losing at least one person.” That number, the headline stat, became the
        team’s rallying cry.
      </p>
      <p>
        Critics worry about gamifying friendship, but early adopters say it’s
        the opposite. “Knowing that{" "}
        {renderFriendName("casey")} is a 93% reliable Captain means I can plan a
        surprise party without anxiety,” one beta tester noted. The data
        doesn’t replace trust; it informs it.
      </p>
      <p>
        FlakyScore’s timeline shows a steady climb from a weekend hack to a
        tool used by thousands. The underlying insight remains unchanged:
        friend groups waste hours debating logistics with people who won’t
        actually show. This surfaces that data without drama, and in doing so,
        gives everyone a little more time back.
      </p>
    </article>
  );
}
