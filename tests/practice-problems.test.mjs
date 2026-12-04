import test from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../shared/curriculum.mjs";
import { databases } from "../shared/databases.mjs";
import {
  practiceProblems,
  pickConceptPracticeProblem,
  pickPracticeProblem,
} from "../shared/practice-problems.mjs";

function assertHintSteps(problem) {
  assert.ok(
    Array.isArray(problem.hint) && problem.hint.length >= 2,
    problem.id,
  );
  for (const step of problem.hint) assert.match(step, /[가-힣]/, problem.id);
}

test("every dataset has multiple complete practice problems with unique IDs", () => {
  assert.equal(
    new Set(practiceProblems.map((problem) => problem.id)).size,
    practiceProblems.length,
  );
  for (const database of databases) {
    const problems = practiceProblems.filter(
      (problem) => problem.database === database.id,
    );
    assert.ok(problems.length >= 2);
    for (const problem of problems) {
      assert.ok(problem.title && problem.answer);
      assertHintSteps(problem);
      assert.ok(
        problem.requirements.length &&
          problem.requirements.every(
            (item) => typeof item === "string" && item.trim(),
          ),
      );
      assert.ok(problem.tables.length);
      assert.match(problem.answer, /^SELECT\b/);
    }
  }
});

test("random choices stay within their dataset, cover every candidate and never immediately repeat", () => {
  for (const database of databases) {
    const pool = practiceProblems.filter(
      (problem) => problem.database === database.id,
    );
    const selected = new Set();
    for (let index = 0; index < pool.length; index++) {
      const problem = pickPracticeProblem(
        database.id,
        null,
        () => (index + 0.5) / pool.length,
      );
      assert.equal(problem.database, database.id);
      selected.add(problem.id);
    }
    assert.equal(selected.size, pool.length);
    for (const previous of pool) {
      for (const random of [() => 0, () => 0.999999]) {
        const next = pickPracticeProblem(database.id, previous.id, random);
        assert.equal(next.database, database.id);
        assert.notEqual(next.id, previous.id);
      }
    }
  }
  assert.equal(pickPracticeProblem("unknown"), null);
});

test("each concept has distinct examples on its own database", () => {
  for (const lesson of lessons) {
    const first = pickConceptPracticeProblem(lesson, null, () => 0);
    if (lesson.kind !== "concept") {
      assert.equal(first, null, lesson.id);
      continue;
    }
    const last = pickConceptPracticeProblem(lesson, null, () => 0.999999);
    assert.ok(first && last, lesson.id);
    assert.notEqual(first.id, last.id, lesson.id);
    assert.notEqual(first.answer, last.answer, lesson.id);
    assert.notDeepEqual(first.hint, last.hint, lesson.id);
    for (const problem of [first, last]) {
      assert.equal(problem.database, lesson.database);
      assert.ok(problem.title && problem.answer.trim());
      assertHintSteps(problem);
      assert.ok(problem.requirements.length > 0);
      assert.notEqual(
        pickConceptPracticeProblem(lesson, problem.id, () => 0).id,
        problem.id,
      );
    }
  }
});
