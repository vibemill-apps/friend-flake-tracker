"use client";
import { Friend } from "../types";
import { formatPercent } from "../utils";

interface CompareFriendsProps {
  selectedFriends: Friend[];
  onReset: () => void;
  onSelectFriend: (id: string) => void;
}

export default function CompareFriends({
  selectedFriends,
  onReset,
  onSelectFriend,
}: CompareFriendsProps) {
  if (selectedFriends.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-stone-300 rounded-lg">
        <p className="text-stone-500 text-lg">
          Click any friend’s name in the article to compare their reliability
          side‑by‑side. Select up to two.
        </p>
      </div>
    );
  }

  const getBarColor = (rate: number) => {
    if (rate <= 0.15) return "bg-emerald-500";
    if (rate <= 0.3) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <section className="border border-stone-200 rounded-lg p-6 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl font-bold text-stone-900">
          Compare Friends
        </h2>
        <button
          onClick={onReset}
          className="text-sm text-stone-500 underline hover:text-stone-700"
        >
          Reset
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {selectedFriends.map((friend) => (
          <div key={friend.id} className="bg-stone-50 p-5 rounded-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-xl font-bold text-stone-900">
                {friend.name}
              </h3>
              <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-medium">
                {friend.type}
              </span>
            </div>
            <p className="text-sm text-stone-600 mt-1">{friend.description}</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Flake rate</span>
                <span className="font-mono font-bold">
                  {formatPercent(friend.flakeRate)}
                </span>
              </div>
              <div className="w-full bg-stone-200 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full ${getBarColor(friend.flakeRate)}`}
                  style={{ width: `${friend.flakeRate * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Attended: {friend.attended}</span>
                <span>Cancelled: {friend.cancelled}</span>
                <span>No‑show: {friend.noShow}</span>
              </div>
            </div>
            <button
              onClick={() => onSelectFriend(friend.id)}
              className="mt-4 text-sm text-amber-700 hover:text-amber-900 underline"
            >
              Remove from comparison
            </button>
          </div>
        ))}
        {selectedFriends.length === 1 && (
          <div className="flex items-center justify-center border-2 border-dashed border-stone-300 rounded-lg p-8 text-stone-400">
            Click another friend’s name to compare
          </div>
        )}
      </div>
    </section>
  );
}
