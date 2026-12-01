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
  test("com senha errada, continua no login e monstra o erro", async ({
    page,
  }) => {
    await page.goto("/login");

    await page.getByPlaceholder("Email").fill(process.env.E2E_EMAIL);
    await page.getByPlaceholder("Senha").fill("senha-errada");
    await page.getByRole("button", { name: "Entrar" }).click();

    await expect(page.locator(".login-erro")).toBeVisible();
    await expect(page).toHaveURL("/login");
  });
  test("sem login, o Kaban manda para tela de login", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/login");
  });
});
