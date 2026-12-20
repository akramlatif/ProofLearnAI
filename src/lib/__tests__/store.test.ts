import { beforeEach, expect, it, vi } from "vitest";
import fs from "fs";
import { getDb, saveDb } from "../db/store";

vi.mock("fs", () => ({
  default: {
    existsSync: vi.fn(() => true),
    readFileSync: vi.fn(),
    writeFileSync: vi.fn(),
    renameSync: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

it("preserves malformed classroom data instead of replacing it with demo grades", () => {
  vi.mocked(fs.readFileSync).mockReturnValue("{");
  expect(getDb).toThrow(SyntaxError);
  expect(fs.writeFileSync).not.toHaveBeenCalled();
});

it("reloads persisted data after a failed save", () => {
  vi.mocked(fs.readFileSync).mockReturnValue('{"quizzes":[]}');
  vi.mocked(fs.renameSync).mockImplementationOnce(() => { throw new Error("disk full"); });
  const db = getDb();
  expect(() => saveDb(db)).toThrow("disk full");
  expect(getDb()).not.toBe(db);
});

