/** «Lộ trình tuần này» on /today: the days of the week the learner is in (the week of the lesson
 * /me/plan hands out), each with where it stands, so the wide screen shows the path and not an empty
 * half. Lessons are the course's own ("Tuần N · Ngày M · …"); the entry check is left out. */
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Check, ChevronRight, Lock, Play } from "lucide-react";

import { listLessons } from "@/lib/api/content";
import type { LessonSummaryOut } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const DAY_RE = /^Tuần (\d+) · Ngày (\d+) · (.+)$/;

type Day = { lesson: LessonSummaryOut; week: number; day: number; name: string };

function parse(l: LessonSummaryOut): Day | null {
  const m = DAY_RE.exec(l.title);
  return m ? { lesson: l, week: Number(m[1]), day: Number(m[2]), name: m[3] } : null;
}

function isDone(l: LessonSummaryOut): boolean {
  const q = l.practice?.questions ?? 0;
  if (q > 0) return (l.practice_answered ?? 0) >= q;
  const items = l.vocab_count + l.grammar_count;
  return items > 0 && (l.mastered ?? 0) >= items;
}

export function WeekPath({ className }: { className?: string }) {
  const q = useQuery({ queryKey: ["lessons"], queryFn: listLessons, staleTime: 5 * 60_000 });
  const days = (q.data ?? []).map(parse).filter((d): d is Day => d !== null);
  if (days.length === 0) return null;
  const next = days.find((d) => d.lesson.is_next) ?? days.find((d) => !isDone(d.lesson)) ?? days[0];
  const week = days.filter((d) => d.week === next.week).sort((a, b) => a.day - b.day);
  const doneCount = week.filter((d) => isDone(d.lesson)).length;
  const weeks = Math.max(...days.map((d) => d.week));

  return (
    <section
      aria-labelledby="week-path-title"
      className={cn("rounded-[24px] border border-line bg-card p-5 shadow-elev-1", className)}
    >
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-2">
            Lộ trình · tuần {next.week}/{weeks}
          </p>
          <h2 id="week-path-title" className="mt-1 text-[19px] font-bold leading-tight">
            {week[0]?.lesson.topics[0] ?? `Tuần ${next.week}`}
          </h2>
        </div>
        <p className="shrink-0 text-[13px] font-semibold tabular-nums text-ink-2">
          {doneCount}/{week.length} ngày
        </p>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div
          className="h-full rounded-full bg-blue transition-[width] duration-700"
          style={{ width: `${week.length ? (doneCount / week.length) * 100 : 0}%` }}
        />
      </div>
      <ol className="mt-4 space-y-1.5">
        {week.map((d) => {
          const done = isDone(d.lesson);
          const current = d.lesson.id === next.lesson.id;
          const locked = d.lesson.access === "locked";
          return (
            <li key={d.lesson.id}>
              <Link
                to="/lesson/$id"
                params={{ id: String(d.lesson.id) }}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex min-h-12 items-center gap-3 rounded-[14px] px-3 py-2 transition-colors",
                  current ? "bg-blue/10 ring-1 ring-blue/40" : "hover:bg-ink/5",
                )}
              >
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold tabular-nums",
                    done
                      ? "bg-green text-primary-foreground"
                      : current
                        ? "bg-blue text-primary-foreground"
                        : "border border-line text-ink-2",
                  )}
                  aria-hidden="true"
                >
                  {done ? <Check size={16} strokeWidth={3} /> : current ? <Play size={14} strokeWidth={2.6} /> : d.day}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-ink-2">
                    Ngày {d.day}
                    {current ? " · học tiếp" : done ? " · đã xong" : ""}
                  </span>
                  <span className={cn("block truncate text-[14px] font-semibold", done && "text-ink-2")}>
                    {d.name}
                  </span>
                </span>
                {locked ? (
                  <Lock size={16} className="shrink-0 text-ink-2" aria-label="Chưa mở" />
                ) : (
                  <ChevronRight size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
      <Link
        to="/lesson"
        className="mt-3 inline-flex min-h-10 items-center gap-1 text-[13px] font-semibold text-blue"
      >
        Xem toàn bộ lộ trình <ChevronRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
