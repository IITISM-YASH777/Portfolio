import { chromium } from 'playwright';

// Streamlit Community Cloud sleeps apps after a stretch of no traffic. Loading
// each app in a real browser session (and clicking the wake button if it's
// already asleep) resets that inactivity timer and keeps them viewer-ready.
const apps = [
  'https://catalyst-ai-agent-yashsaxena3779.streamlit.app/',
  'https://resumerankerld-jw2dguaztp8nkrkkwcmdpp.streamlit.app/',
];

const browser = await chromium.launch();
let failed = 0;

for (const url of apps) {
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120_000 });

    // If the app is asleep, click the "get this app back up" button.
    const wake = page.getByRole('button', { name: /back up|wake|reboot/i });
    if (await wake.count()) {
      await wake.first().click().catch(() => {});
      console.log(`woke: ${url}`);
    }

    // Stay ~45s so a real viewer session registers and resets the timer.
    await page.waitForTimeout(45_000);
    console.log(`ok: ${url}`);
  } catch (err) {
    failed += 1;
    console.error(`error visiting ${url}: ${err.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
// Don't fail the whole workflow for a single flaky visit; only if both failed.
process.exit(failed >= apps.length ? 1 : 0);
