// Garde-fous responsive (repris du site d'Alizée) : pas de débordement
// horizontal et des cibles tactiles assez grandes sur mobile.
import { test, expect } from "@playwright/test";

const PAGES = ["/LauraHebrant/", "/LauraHebrant/about-me/"];
const CIBLE_MIN = 40;

for (const chemin of PAGES) {
  test(`${chemin} ne déborde pas horizontalement`, async ({ page }) => {
    await page.goto(chemin);
    await page.waitForLoadState("networkidle");
    const { scroll, fenetre } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      fenetre: window.innerWidth,
    }));
    expect(scroll, `${chemin} déborde de ${scroll - fenetre}px`).toBeLessThanOrEqual(fenetre + 1);
  });

  test(`${chemin} a des cibles tactiles atteignables`, async ({ page }) => {
    await page.goto(chemin);
    await page.waitForLoadState("networkidle");
    const petites = await page.evaluate((min) => {
      const out = [];
      document.querySelectorAll("a, button, summary").forEach((el) => {
        if (el.classList.contains("skip-link")) return;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (r.height < min || r.width < min) {
          out.push(`${(el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30)} (${Math.round(r.width)}x${Math.round(r.height)})`);
        }
      });
      return [...new Set(out)];
    }, CIBLE_MIN);
    expect(petites, `cibles trop petites sur ${chemin}`).toEqual([]);
  });
}
