"use client";
import { useRef, useState } from "react";
import Hero from "../lib/components/Hero";
import ArticleBody from "../lib/components/ArticleBody";
import FriendTimeline from "../lib/components/FriendTimeline";
import CompareFriends from "../lib/components/CompareFriends";
import { friends, timelineEvents } from "../lib/data";

export default function Page() {
  const [compareFirstId, setCompareFirstId] = useState<string | null>(null);
  const [compareSecondId, setCompareSecondId] = useState<string | null>(null);
  const compareRef = useRef<HTMLDivElement>(null);

  const handleFriendClick = (friendId: string) => {
    // Avoid duplicate selection
    if (compareFirstId === friendId) {
      setCompareFirstId(null);
      return;
    }
    if (compareSecondId === friendId) {
      setCompareSecondId(null);
      return;
    }
    if (!compareFirstId) {
      setCompareFirstId(friendId);
    } else if (!compareSecondId) {
      setCompareSecondId(friendId);
    } else {
      // Both slots filled, replace first
      setCompareFirstId(friendId);
      setCompareSecondId(null);
    }
    compareRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const resetComparison = () => {
    setCompareFirstId(null);
    setCompareSecondId(null);
  };

  const selectedFriends = friends.filter(
    (f) => f.id === compareFirstId || f.id === compareSecondId
  );

  return (
    <main className="bg-stone-51 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Hero
          headline="The Bot That Knows Who’s Really Coming"
          subtitle="FlakyScore silently logs RSVPs, cancellations, and no-shows across your group chats — then surfaces reliability stats without the drama."
          lede="After tracking thousands of plans across a dozen friend groups, the data reveals a truth we all suspected: some friends are predictably unpredictable. Here’s what the numbers say."
          counterValue={62}
          counterLabel="% of weekend plans that lose at least one person to a last‑minute cancellation"
        />
        <ArticleBody
          friends={friends}
          onFriendClick={handleFriendClick}
          selectedFriendIds={[compareFirstId, compareSecondId].filter(Boolean) as string[]}
        />
        <FriendTimeline events={timelineEvents} />
        <div ref={compareRef} className="mt-20">
          <CompareFriends
            selectedFriends={selectedFriends}
            onReset={resetComparison}
            onSelectFriend={handleFriendClick}
          />
        </div>
      </div>
    </main>
  );
}
// not sure why
// adjust
