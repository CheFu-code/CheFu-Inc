import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    // Block all external traffic. No email is sent by these checks.
    await page.route("**/*", async route => {
        if (new URL(route.request().url()).hostname === "localhost") {
            await route.continue();
        } else {
            await route.abort();
        }
    });
});

test("funding page uses email without a form or backend submission", async ({ page }, testInfo) => {
    const submissions: string[] = [];
    page.on("request", request => {
        if (request.method() === "POST") submissions.push(request.url());
    });
    await page.goto("/investor-enquiries");
    await page.getByRole("button", { name: "Only necessary", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Investor Enquiries");
    await expect(page.getByText("Chefu Technologies develops software, practical AI systems and digital products in South Africa. This page is the company\u2019s point of contact for prospective investors, venture capital firms, institutional investors and investment partners. Our long-term focus is to develop our product portfolio and strengthen our software and AI capabilities. Responsible innovation and continuous improvement guide our approach to sustainable growth and long-term value creation.", { exact: true })).toBeVisible();
    await expect(page.locator("main form")).toHaveCount(0);
    await expect(page.locator("main input, main textarea")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Send an investor enquiry" })).toHaveAttribute("href", "mailto:investors@chefu.co.za?subject=Funding%20enquiry");
    await expect(page.getByText("Your email app will open", { exact: false })).toBeVisible();
    await expect(page.getByRole("link", { name: "View our products" })).toHaveAttribute("href", "/products");
    await expect(page.locator("main").getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath("funding-page.png"), fullPage: true });
    expect(submissions).toEqual([]);
});

test("Company navigation and footer link to funding enquiries", async ({ page }, testInfo) => {
    await page.goto("/investor-enquiries");
    await page.getByRole("button", { name: "Only necessary", exact: true }).click();
    if (testInfo.project.name === "mobile") {
        await page.getByRole("button", { name: "Open menu" }).click();
        await expect(page.locator("nav").getByRole("link", { name: "Investor & Funding Enquiries" })).toHaveAttribute("href", "/investor-enquiries");
    } else {
        await page.getByRole("button", { name: "Company" }).click();
        await expect(page.getByRole("menuitem", { name: "Investor & Funding Enquiries" })).toHaveAttribute("href", "/investor-enquiries");
        await page.keyboard.press("Escape");
    }
    await expect(page.locator("footer").getByRole("link", { name: "Investor & Funding Enquiries" })).toHaveAttribute("href", "/investor-enquiries");
});
