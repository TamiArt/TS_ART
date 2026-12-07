import { describe, expect, it } from "vitest";
import { allLessons, curriculum } from "./curriculum";

describe("TS·ART curriculum", () => {
  it("keeps modules in a continuous learning order", () => {
    const moduleIds = curriculum.map((module) => module.id);

    expect(moduleIds).toEqual(
      Array.from({ length: curriculum.length }, (_, index) => index + 1)
    );
    expect(curriculum[curriculum.length - 1]).toMatchObject({
      id: 22,
      title: "Цвет: круг, тон, насыщенность и гармония",
    });
  });

  it("provides authored lessons or a dedicated teaching component in every module", () => {
    expect(
      curriculum.every(
        (module) =>
          module.status === "available" &&
          (module.lessons.length > 0 || module.content === "oil-painting-techniques")
      )
    ).toBe(true);

    const oilTechniquesModule = curriculum.find(
      (module) => module.content === "oil-painting-techniques"
    );
    expect(oilTechniquesModule).toMatchObject({
      id: 21,
      title: "Техники масляной живописи",
      lessons: [],
    });

    const colorModule = curriculum[curriculum.length - 1];
    expect(colorModule.lessons.map((lesson) => lesson.id)).toEqual([
      "m22-color-wheel",
      "m22-tone-saturation",
      "m22-color-harmony",
      "m22-wada-sanzo",
      "m22-pigment-mixing",
    ]);
  });

  it("keeps lesson totals derived from curriculum data", () => {
    const expectedLessons = curriculum.reduce(
      (total, module) => total + module.lessons.length,
      0
    );

    expect(allLessons).toHaveLength(expectedLessons);
    expect(allLessons.length).toBeGreaterThan(0);
  });

  it("uses unique lesson IDs and complete learning steps", () => {
    const ids = allLessons.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const lesson of allLessons) {
      expect(lesson.title.trim()).not.toBe("");
      expect(lesson.duration.trim()).not.toBe("");
      expect(lesson.objective.trim()).not.toBe("");
      expect(lesson.materials.trim()).not.toBe("");
      expect(lesson.steps.length).toBeGreaterThanOrEqual(3);
      expect(lesson.steps.every((step) => step.trim().length > 0)).toBe(true);
      expect(lesson.selfCheck.length).toBeGreaterThanOrEqual(2);
      expect(lesson.selfCheck.every((criterion) => criterion.trim().length > 0)).toBe(true);
    }
  });

  it("keeps the negative-space lesson aligned with its five-step visual tutorial", () => {
    const lesson = allLessons.find((item) => item.id === "negative-space");
    expect(lesson?.title).toBe("Рисуем пространство вокруг предмета");
    expect(lesson?.duration).toBe("7 мин");
    expect(lesson?.objective).toContain("пустые промежутки вокруг формы");
    expect(lesson?.materials).toContain("бумага и карандаш");
    expect(lesson?.steps).toHaveLength(5);
    expect(lesson?.steps[0]).toContain("вокруг него были видны промежутки");
    expect(lesson?.steps[2]).toContain("форму этого промежутка");
    expect(lesson?.steps[3]).toContain("второй промежуток");
    expect(lesson?.steps[4]).toContain("внешний силуэт");
    expect(lesson?.selfCheck).toHaveLength(2);
  });

  it("teaches the foreground entry into a landscape composition", () => {
    const lesson = allLessons.find((item) => item.id === "m11-entry-into-picture");
    expect(lesson?.title).toBe("Вход в картину: как вести взгляд зрителя");
    expect(lesson?.objective).toContain("передний план");
    expect(lesson?.steps[0]).toContain("вход в картину");
    expect(lesson?.steps.some((step) => step.includes("Пример 1 — дорога"))).toBe(true);
    expect(lesson?.steps.some((step) => step.includes("Пример 2 — река"))).toBe(true);
    expect(lesson?.steps.some((step) => step.includes("Пример 3 — ограда"))).toBe(true);
    expect(lesson?.selfCheck).toHaveLength(4);
  });

  it("teaches staffage figures as secondary elements in landscape composition", () => {
    const lesson = allLessons.find((item) => item.id === "m11-staffage-figures");
    expect(lesson?.title).toBe("Стаффажные фигуры в пейзаже");
    expect(lesson?.objective).toContain("второстепенные фигуры");
    expect(lesson?.steps[0]).toContain("Staffage");
    expect(lesson?.steps.some((step) => step.includes("масштаба, точки зрения"))).toBe(true);
    expect(lesson?.selfCheck).toHaveLength(3);
  });

  it("includes a dedicated pigment testing sequence in Module 7", () => {
    const colourLab = curriculum.find((module) => module.id === 7);
    expect(colourLab?.lessons.map((lesson) => lesson.id)).toContain("m07-lab-card");
    expect(colourLab?.lessons.some((lesson) => lesson.title.includes("зелени"))).toBe(true);
  });

  it("keeps a range of short exercises across the learning path", () => {
    expect(allLessons.filter((lesson) => lesson.kind === "practice").length).toBeGreaterThanOrEqual(20);
  });
});
