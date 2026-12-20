import { z } from "zod";

export function paperMarks(max: number) {
  return z.array(z.object({
    student_id: z.string().min(1),
    score: z.number().finite().min(0).max(max),
  })).min(1);
}

export function changedMarks(scores: Record<string, string>) {
  return Object.entries(scores)
    .filter(([, score]) => score.trim() !== "")
    .map(([student_id, score]) => ({ student_id, score: Number(score) }));
}
