import { TimelineEvent } from "../types";

interface FriendTimelineProps {
  events: TimelineEvent[];
}

export default function FriendTimeline({ events }: FriendTimelineProps) {
  return (
    <section className="mt-20 border-t border-stone-200 pt-12">
      <h2 className="font-serif text-3xl font-bold text-stone-900 mb-8">
        How FlakyScore Came to Be
      </h2>
      <div className="space-y-10 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-stone-300">
        {events.map((event, idx) => (
          <div key={idx} className="relative pl-12">
            <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-amber-600 ring-4 ring-stone-50" />
            <time className="text-sm uppercase tracking-widest text-stone-500">
              {event.date}
            </time>
            <h3 className="mt-1 font-sans text-xl font-semibold text-stone-900">
              {event.headline}
            </h3>
            <p className="mt-2 text-stone-700 leading-relaxed max-w-prose">
              {event.details}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
