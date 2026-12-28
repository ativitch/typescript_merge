import { describe, expect, it } from "vitest";
import { merge } from "./merge.js";

describe("merge", () => {
  it("merges three collections in ascending order", () => {
    expect(merge([1, 4], [2, 5], [6, 3])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("returns an empty array when all collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });
  it("Collection with different lengths", () => {
    expect(merge([1], [2,3], [6,5,4])).toEqual([1,2,3,4,5,6]);
  });
  it("Only one collection have numbers", () => {
    expect(merge([], [], [6,5,4,3,2,1])).toEqual([1,2,3,4,5,6]);
  });
  it("Duplicate number accross collections", () => {
    expect(merge([1,2,3,4], [2,3,4,5], [6,5,4,3])).toEqual([1,2,2,3,3,3,4,4,4,5,5,6]);
  });
  it("Contains Zero", () => {
    expect(merge([0,1,2,3], [2,4,6], [3,2,1])).toEqual([0,1,1,2,2,2,3,3,4,6]);
  });
});