/** 시리즈 안에서 현재 글의 이전/다음 글을 찾는 순수 로직 (글 하단 이동 박스용) */

export interface SeriesNavItem {
  postId: number;
  title: string;
  /** null이면 링크할 수 없는 항목(공개 주소 없음) — 이웃 계산에서 제외 */
  slug: string | null;
}

export interface SeriesNeighbor {
  title: string;
  slug: string;
  /** 시리즈 안에서 몇 번째 글인지 (1부터) */
  number: number;
}

export interface SeriesNeighbors {
  /** 현재 글이 몇 번째인지 (1부터) */
  number: number;
  total: number;
  prev: SeriesNeighbor | null;
  next: SeriesNeighbor | null;
}

/**
 * items는 시리즈 내 순서대로 정렬돼 있다고 가정한다.
 * 링크할 수 없는 항목(slug 없음)은 건너뛰고, 현재 글이 목록에 없으면 null.
 */
export function computeSeriesNeighbors(
  items: SeriesNavItem[],
  currentPostId: number,
): SeriesNeighbors | null {
  const linkable = items.filter((item) => item.slug !== null || item.postId === currentPostId);
  const index = linkable.findIndex((item) => item.postId === currentPostId);
  if (index < 0) return null;

  const toNeighbor = (i: number): SeriesNeighbor | null => {
    const item = linkable[i];
    if (!item || item.slug === null) return null;
    return { title: item.title, slug: item.slug, number: i + 1 };
  };

  return {
    number: index + 1,
    total: linkable.length,
    prev: toNeighbor(index - 1),
    next: toNeighbor(index + 1),
  };
}
