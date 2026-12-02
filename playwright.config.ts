import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./tests/browser",
    fullyParallel: false,
    workers: 1,
    use: {
        baseURL: "http://localhost:3100",
        // Use the installed Edge browser; no browser download is required.
        channel: "msedge",
        trace: "retain-on-failure",
    },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"] } },
        { name: "mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
    ],
    webServer: [
        { command: "npm run start -- --port 3100", url: "http://localhost:3100/investor-enquiries", env: { NEXT_BUILD_DIR: process.env.NEXT_BUILD_DIR || ".next-review" }, reuseExistingServer: false },
    ],
});
