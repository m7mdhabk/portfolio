import { expect, it } from "vitest";
import { ar } from "@/content/ar";
import { en } from "@/content/en";
import { projectSlugs } from "@/content/site";

it("publishes the NTI project first in both languages with working asset references", () => {
  for (const t of [en, ar]) {
    expect(t.projects.items.map(p => p.slug)).toEqual([...projectSlugs]);
    const project = t.projects.items[0]!;
    expect(project.slug).toBe("aural");
    expect(project.summary).toContain("NTI");
    expect(project.repoUrl).toBe("https://github.com/m7mdhabk/Aural");
    expect(project.demoUrl).toBe("https://aurel-six-indol.vercel.app/");
    expect(project.cover).not.toEqual(project.comparison);
    expect(t.experience.items.some(item => item.kind === "training" && item.body.includes("AUREL"))).toBe(true);
  }
  expect(ar.projects.items[0]?.summary).toMatch(/[ء-ي]/);
  expect(en.projects.items[0]?.summary).not.toMatch(/[ء-ي]/);
});
