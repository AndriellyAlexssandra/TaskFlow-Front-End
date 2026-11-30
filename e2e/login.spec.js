import { test, expect } from "@playwright/test";

test.describe("Login", () => {
  test("com e-mail e senha certos, abre o Kanban", async ({ page }) => {
    await page.goto("/login");
    await page.getByPlaceholder("Email").fill(process.env.E2E_EMAIL);
    await page.getByPlaceholder("Senha").fill(process.env.E2E_SENHA);
    await page.getByRole("button", { name: "Entrar" }).click();
    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { name: "A Fazer" })).toBeVisible();
  });
});
