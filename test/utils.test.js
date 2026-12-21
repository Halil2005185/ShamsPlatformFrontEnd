import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { getSavedCourses, isCourseSaved, saveCourse, toggleSaveCourse, unsaveCourse } from "../src/utils/savedCourses.js";
import { getBunnyHlsUrl, getBunnyVideoUrl } from "../src/utils/bunnyVideo.js";

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, String(value)),
};

beforeEach(() => store.clear());

test("a course is saved once", () => {
  saveCourse(1);
  saveCourse(1);
  saveCourse(2);
  assert.deepEqual(getSavedCourses(), [1, 2]);
});

test("a saved course can be removed", () => {
  saveCourse(1);
  saveCourse(2);
  assert.deepEqual(unsaveCourse(1), [2]);
  assert.ok(!isCourseSaved(1));
});

test("the bookmark button switches between saved and not saved", () => {
  toggleSaveCourse(1);
  assert.ok(isCourseSaved(1));
  toggleSaveCourse(1);
  assert.ok(!isCourseSaved(1));
});

test("video links need a video ID", () => {
  assert.equal(getBunnyVideoUrl("", "lib"), null);
  assert.equal(getBunnyHlsUrl(null, "lib"), null);
  assert.ok(getBunnyVideoUrl("vid", "lib").startsWith("https://iframe.mediadelivery.net/embed/lib/vid?"));
});
