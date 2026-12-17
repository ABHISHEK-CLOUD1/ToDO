import { useMemo, useState } from "react";
import { ExternalLink, MessageSquare, Users } from "lucide-react";
import { SOCIAL_APP_NAME } from "../../config/brand";
import {
  GENERATION_CONFIG,
  type GenerationCohort,
  type SuDOThreadResponse,
  type ThreadComment,
} from "../../types/thread";
import { CommentItem } from "./CommentItem";

type FilterOption = "All" | GenerationCohort;

const COHORT_FILTERS: FilterOption[] = [
  "All",
  "Gen Z",
  "Millennial",
  "Gen X",
  "Boomer",
];

interface LiveThreadTabProps {
  thread: SuDOThreadResponse | null;
  loading: boolean;
}

function filterCommentsByCohort(
  comments: ThreadComment[],
  cohort: FilterOption
): ThreadComment[] {
  if (cohort === "All") return comments;

  return comments.reduce<ThreadComment[]>((acc, comment) => {
    const filteredReplies = comment.replies
      ? filterCommentsByCohort(comment.replies, cohort)
      : [];

    if (comment.generation === cohort) {
      acc.push({
        ...comment,
        replies: filteredReplies,
      });
    } else if (filteredReplies.length > 0) {
      // Promote matching nested replies so they remain visible under the filter
      acc.push(...filteredReplies);
    }

    return acc;
  }, []);
}

export function LiveThreadTab({ thread, loading }: LiveThreadTabProps) {
  const [selectedCohort, setSelectedCohort] = useState<FilterOption>("All");

  const visibleComments = useMemo(() => {
    if (!thread) return [];
    return filterCommentsByCohort(thread.comments, selectedCohort);
  }, [thread, selectedCohort]);

  const handleOpenSuDOThread = () => {
    if (!thread) return;
    if (typeof chrome !== "undefined" && chrome.tabs?.create) {
      void chrome.tabs.create({ url: thread.threadUrl });
    } else {
      window.open(thread.threadUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="flex h-full flex-col">
      {/* Generational Filter Bar */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 px-3 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {COHORT_FILTERS.map((cohort) => {
            const isActive = selectedCohort === cohort;
            const meta = cohort === "All" ? null : GENERATION_CONFIG[cohort];

            return (
              <button
                key={cohort}
                type="button"
                onClick={() => setSelectedCohort(cohort)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  isActive
                    ? "border-slate-300/60 bg-slate-100 text-slate-950 shadow-sm"
                    : "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {meta && (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: meta.color }}
                    aria-hidden="true"
                  />
                )}
                <span>{cohort}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Thread Metadata */}
      {thread && (
        <div className="flex items-center justify-between border-b border-slate-800/60 px-3.5 py-2 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
            <Users className="h-3.5 w-3.5 text-cyan-400" />
            {thread.participantCount} verified humans
          </span>
          {thread.isMockFallback && (
            <span className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[10px] text-slate-400">
              Preview Mode
            </span>
          )}
        </div>
      )}

      {/* Threaded Comments */}
      <div className="flex-1 overflow-y-auto px-3.5 py-3">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-lg border border-slate-800/70 bg-slate-900/40 p-3"
              >
                <div className="h-3 w-32 rounded bg-slate-800" />
                <div className="mt-2 h-3 w-full rounded bg-slate-800/80" />
                <div className="mt-1.5 h-3 w-4/5 rounded bg-slate-800/60" />
              </div>
            ))}
          </div>
        ) : visibleComments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30 px-4 py-10 text-center">
            <MessageSquare className="h-7 w-7 text-slate-500" />
            <p className="mt-2 text-xs font-medium text-slate-300">
              No comments from {selectedCohort} yet
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Switch to All or start the conversation on {SOCIAL_APP_NAME}.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleComments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-slate-800/80 bg-slate-950/90 p-3">
        <button
          type="button"
          onClick={handleOpenSuDOThread}
          disabled={!thread}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Join Discussion on {SOCIAL_APP_NAME}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
