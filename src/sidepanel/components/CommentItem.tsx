import { ArrowBigUp, ShieldCheck } from "lucide-react";
import { GENERATION_CONFIG, type ThreadComment } from "../../types/thread";

interface CommentItemProps {
  comment: ThreadComment;
  depth?: number;
}

export function CommentItem({ comment, depth = 0 }: CommentItemProps) {
  const genMeta = GENERATION_CONFIG[comment.generation];
  const indentClass = depth > 0 ? "ml-3 pl-3" : "pl-3";

  return (
    <div
      className={`relative border-l-2 py-2 ${indentClass}`}
      style={{ borderLeftColor: genMeta.color }}
    >
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${genMeta.bgTint} ${genMeta.borderTint} ${genMeta.textTint}`}
          title={genMeta.label}
        >
          <span>{genMeta.emoji}</span>
          <span>{genMeta.label}</span>
        </span>

        <span className="font-mono text-xs font-semibold text-slate-100">
          @{comment.pseudonym}
        </span>

        {comment.verifiedHuman && (
          <span
            className="inline-flex items-center text-emerald-400"
            title="AI-verified human participant"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
        )}

        <span className="ml-auto text-[11px] text-slate-500">
          {comment.timestamp}
        </span>
      </div>

      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-200">
        {comment.body}
      </p>

      <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-1.5 py-0.5 font-medium text-slate-300">
          <ArrowBigUp className="h-3.5 w-3.5 text-cyan-400" />
          {comment.upvotes}
        </span>
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-2 space-y-1">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
