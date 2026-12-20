import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'

dotenv.config({
  path: process.env.ENV_NAME ? `./env-files/.env.${process.env.ENV_NAME}` : './env-files/.env.demo'
})


export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 90000,
  reporter: [
    ['html', {open:'always'}]
  ],
  expect: {
    timeout: 30000, 
  },

  use: {

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [

    {
      name: 'Global Setup',
      testMatch: /.*global-setup\.ts/,
    },

    {
      name: 'chromium',
      dependencies: ['Global Setup'],
      use: { ...devices['Desktop Chrome'],
        storageState: './playwright-auth/auth.json',
       },
    }

  ],
});
