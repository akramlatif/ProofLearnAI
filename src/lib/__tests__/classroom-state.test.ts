import { expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/state/route";
import { getDb } from "@/lib/db/store";
import { buildSeedDatabase } from "@/lib/db/seed-data";

vi.mock("@/lib/db/store", () => ({ getDb: vi.fn() }));

it("returns only chunks belonging to the student's enrolled classrooms", async () => {
  const db = buildSeedDatabase();
  db.enrollments = [{ ...db.enrollments[0], student_id: "stu-02", classroom_id: "enrolled" }];
  db.materials = ["enrolled", "other"].map(id => ({ ...db.materials[0], classroom_id: id, id }));
  db.material_chunks = ["enrolled", "other", "removed"].map(id => ({
    ...db.material_chunks[0], id, material_id: id,
  }));
  vi.mocked(getDb).mockReturnValue(db);
  const response = await GET(new NextRequest("http://localhost/api/state?userId=stu-02"));
  const state = await response.json();
  expect(state.materials).toEqual([db.materials[0]]);
  expect(state.material_chunks).toEqual([db.material_chunks[0]]);
});
