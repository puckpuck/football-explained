import type { Lesson } from "./lessons";
import { COVERAGE_LESSONS } from "./coverages";
import { ROUTE_LESSONS } from "./routes";
import { RUN_LESSONS } from "./runs";

/** Every lesson with an animated play, in learning order. */
export const LESSONS: Lesson[] = [...ROUTE_LESSONS, ...RUN_LESSONS, ...COVERAGE_LESSONS];

/** The lessons of one topic. */
export const lessonsIn = (topic: string) => LESSONS.filter((l) => l.topic === topic);
export const findLesson = (topic: string, id: string) =>
  LESSONS.find((l) => l.topic === topic && l.id === id);
