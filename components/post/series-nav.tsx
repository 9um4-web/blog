import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { SeriesNeighbors } from "@/lib/series-nav";

export interface SeriesNavData extends SeriesNeighbors {
  seriesId: number;
  name: string;
  slug: string;
}

/** 글 하단 시리즈 이동 박스: 이전 글 / 다음 글 + 시리즈 전체 보기 */
export function SeriesNav({ nav }: { nav: SeriesNavData }) {
  return (
    <nav
      aria-label={`${nav.name} 시리즈 이동`}
      className="mt-12 rounded-lg border bg-card p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-mono text-xs font-semibold text-primary">
          시리즈 · {nav.name}{" "}
          <span className="font-normal text-muted-foreground">
            ({nav.number}/{nav.total})
          </span>
        </p>
        <Link
          href={`/series/${nav.slug}`}
          className="text-[0.85rem] text-muted-foreground transition-colors hover:text-foreground"
        >
          전체 {nav.total}편 보기
        </Link>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-3">
        {nav.prev ? (
          <Link
            href={`/${nav.prev.slug}`}
            className="min-w-56 flex-1 rounded-lg border bg-background px-4 py-3.5 transition-colors hover:border-primary"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              이전 글 · #{nav.prev.number}
            </span>
            <span className="mt-1.5 block text-[0.95rem] leading-snug font-semibold break-keep">
              {nav.prev.title}
            </span>
          </Link>
        ) : (
          <div className="min-w-56 flex-1 rounded-lg border border-dashed px-4 py-3.5 text-muted-foreground">
            <span className="text-xs">이전 글</span>
            <span className="mt-1.5 block text-[0.95rem] leading-snug">시리즈의 첫 글이에요</span>
          </div>
        )}

        {nav.next ? (
          <Link
            href={`/${nav.next.slug}`}
            className="min-w-56 flex-1 rounded-lg border bg-background px-4 py-3.5 text-right transition-colors hover:border-primary"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
              다음 글 · #{nav.next.number}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1.5 block text-[0.95rem] leading-snug font-semibold break-keep">
              {nav.next.title}
            </span>
          </Link>
        ) : (
          <div className="min-w-56 flex-1 rounded-lg border border-dashed px-4 py-3.5 text-right text-muted-foreground">
            <span className="text-xs">다음 글</span>
            <span className="mt-1.5 block text-[0.95rem] leading-snug">시리즈의 마지막 글이에요</span>
          </div>
        )}
      </div>
    </nav>
  );
}
