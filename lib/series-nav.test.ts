import { describe, expect, it } from "vitest";
import { computeSeriesNeighbors, type SeriesNavItem } from "./series-nav";

const item = (postId: number, slug: string | null = `p${postId}`): SeriesNavItem => ({
  postId,
  title: `글 ${postId}`,
  slug,
});

describe("computeSeriesNeighbors", () => {
  const items = [item(1), item(2), item(3), item(4)];

  it("가운데 글은 이전/다음이 모두 있다", () => {
    const n = computeSeriesNeighbors(items, 3);
    expect(n?.number).toBe(3);
    expect(n?.total).toBe(4);
    expect(n?.prev).toEqual({ title: "글 2", slug: "p2", number: 2 });
    expect(n?.next).toEqual({ title: "글 4", slug: "p4", number: 4 });
  });

  it("첫 글은 이전이 없고 마지막 글은 다음이 없다", () => {
    expect(computeSeriesNeighbors(items, 1)?.prev).toBeNull();
    expect(computeSeriesNeighbors(items, 4)?.next).toBeNull();
  });

  it("현재 글이 시리즈에 없으면 null (비공개 글 등)", () => {
    expect(computeSeriesNeighbors(items, 99)).toBeNull();
  });

  it("slug 없는 항목은 이웃 계산과 번호에서 제외한다", () => {
    const withGap = [item(1), item(2, null), item(3)];
    const n = computeSeriesNeighbors(withGap, 3);
    expect(n?.total).toBe(2);
    expect(n?.number).toBe(2);
    expect(n?.prev).toEqual({ title: "글 1", slug: "p1", number: 1 });
  });

  it("글이 하나뿐이면 이웃이 없다", () => {
    const n = computeSeriesNeighbors([item(7)], 7);
    expect(n).toEqual({ number: 1, total: 1, prev: null, next: null });
  });
});
