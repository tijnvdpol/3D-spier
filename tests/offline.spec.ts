import { expect, test } from "@playwright/test";

test("de app draait volledig zonder internet", async ({ page }) => {
  const geblokkeerd: string[] = [];
  const fouten: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") fouten.push(m.text()); });
  page.on("pageerror", (e) => fouten.push(e.message));

  await page.route("**/*", (route) => {
    const { hostname } = new URL(route.request().url());
    if (hostname === "localhost" || hostname === "127.0.0.1") return route.continue();
    geblokkeerd.push(route.request().url());
    return route.abort();
  });

  await page.goto("/");
  await expect(page.getByText("Bron: Z-Anatomy – CC BY-SA 4.0")).toBeVisible();
  await expect(page.getByText("Lichaam laden…")).toBeVisible();
  await expect(page.getByText("Lichaam laden…")).toBeHidden({ timeout: 60_000 });

  await page.getByRole("button", { name: /^Musculus biceps brachii/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Musculus biceps brachii" })).toBeVisible();
  await expect(page.getByLabel("Hoek")).toBeVisible();

  expect(geblokkeerd).toEqual([]);
  expect(fouten).toEqual([]);
});
