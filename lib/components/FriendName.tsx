import React, { useState } from "react";
import { Friend } from "../types";
import { formatPercent } from "../utils";

interface FriendNameProps {
  friend: Friend;
  isSelected: boolean;
  onClick: () => void;
}

const FriendName: React.FC<FriendNameProps> = ({
  friend,
  isSelected,
  onClick,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onFocus={() => setShowTooltip(true)}
      onBlur={() => setShowTooltip(false)}
      tabIndex={0}
      role="button"
      aria-label={`${friend.name} flake rate ${formatPercent(friend.flakeRate)}`}
    >
      <span
        onClick={onClick}
        className={`cursor-pointer border-b-2 border-dotted hover:border-amber-600 transition-all ${
          isSelected
            ? "bg-amber-100 border-amber-700 text-amber-900 px-1 rounded"
            : "border-stone-400 hover:text-amber-800"
        }`}
      >
        {friend.name}
      </span>
      <div
        className={`absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-white border border-stone-200 rounded-lg shadow-lg transition-opacity duration-200 ${
          showTooltip ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-stone-900">{friend.name}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
            {friend.type}
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-stone-500">
            <span>Flake rate</span>
            <span className="font-mono">{formatPercent(friend.flakeRate)}</span>
          </div>
          <div className="w-full bg-stone-200 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full ${
                friend.flakeRate <= 0.15
                  ? "bg-emerald-500"
                  : friend.flakeRate <= 0.3
                  ? "bg-amber-500"
                  : "bg-red-500"
              }`}
              style={{ width: `${Math.round(friend.flakeRate * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-stone-400 mt-1">
            <span>Attended: {friend.attended}</span>
            <span>Cancelled: {friend.cancelled}</span>
            <span>No‑show: {friend.noShow}</span>
          </div>
        </div>
        <p className="text-xs text-stone-600 mt-2 leading-tight">
          {friend.description}
        </p>
      </div>
    </span>
  );
};

export default FriendName;
