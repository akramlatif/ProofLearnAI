import { expect, it } from "vitest";
import { changedMarks, paperMarks } from "../paper-marks";

it("skips blank paper marks but records explicit zero and fractional scores", () => {
  const entries = changedMarks({ absent: "", cleared: " ", zero: "0", graded: "8.5" });
  expect(paperMarks(10).parse(entries)).toEqual([
    { student_id: "zero", score: 0 },
    { student_id: "graded", score: 8.5 },
  ]);
});

it("rejects an entire batch before saving any invalid marks", () => {
  expect(paperMarks(10).safeParse([]).success).toBe(false);
  for (const score of [null, "", -1, 11, NaN, Infinity]) {
    expect(paperMarks(10).safeParse([
      { student_id: "a", score: 5 }, { student_id: "b", score },
    ]).success).toBe(false);
  }
});
