import { chromium, type Browser, type Page } from 'playwright';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdir } from 'fs/promises';

// Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const CONFIG = {
  devServerUrl: 'http://localhost:5173',
  viewport: { width: 1280, height: 720 },
  thumbnailWidth: 400,
  outputDir: join(__dirname, '../public/screenshots'),
  // Timeout for page loads
  timeout: 30000,
};

// Example manifest type
interface ExampleDefinition {
  id: string;
  name: string;
  description: string;
  tags: string[];
  screenshot: string;
  component: string;
  sections: unknown[];
}

// Dynamically import examples to handle ESM
async function loadExamples(): Promise<ExampleDefinition[]> {
  const { examples } = await import('../src/data/examples.ts');
  return examples;
}

async function ensureOutputDir() {
  await mkdir(CONFIG.outputDir, { recursive: true });
}

async function waitForPageReady(page: Page) {
  // Wait for network to settle
  await page.waitForLoadState('networkidle');

  // Wait for fonts to load
  await page.evaluate(() => document.fonts.ready);

  // Wait a moment for any CSS transitions to complete
  await page.waitForTimeout(500);
}

async function disableAnimations(page: Page) {
  // Inject CSS to disable animations for consistent screenshots
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `,
  });
}

async function applyTheme(
  page: Page,
  colorTheme: string = 'default',
  mode: string = 'light'
) {
  await page.evaluate(({ colorTheme, mode }) => {
    const root = document.documentElement;

    // Clear existing theme classes
    root.classList.remove('light', 'dark');
    root.classList.remove('theme-ocean', 'theme-sunset', 'theme-forest');
    root.classList.remove('typography-modern', 'typography-classic');

    // Apply specified theme (default to light mode, default color, modern typography)
    root.classList.add(mode);
    if (colorTheme !== 'default') {
      root.classList.add(`theme-${colorTheme}`);
    }
    root.classList.add('typography-modern');
  }, { colorTheme, mode });

  // Wait for CSS transitions to complete
  await page.waitForTimeout(100);
}

async function captureExample(
  page: Page,
  exampleId: string,
  exampleName: string
): Promise<void> {
  const url = `${CONFIG.devServerUrl}/preview/${exampleId}`;

  console.log(`Capturing: ${exampleName} (${exampleId})`);

  try {
    await page.goto(url, { timeout: CONFIG.timeout });
    await disableAnimations(page);
    await applyTheme(page, 'default', 'light');
    await waitForPageReady(page);

    // Capture full page screenshot
    const fullPath = join(CONFIG.outputDir, `${exampleId}-full.png`);
    await page.screenshot({
      path: fullPath,
      fullPage: true,
    });
    console.log(`  Full: ${fullPath}`);

    // Generate thumbnail from viewport-sized crop
    const thumbPath = join(CONFIG.outputDir, `${exampleId}.png`);

    // Take viewport screenshot for thumbnail (above-the-fold)
    const viewportBuffer = await page.screenshot();

    await sharp(viewportBuffer)
      .resize(CONFIG.thumbnailWidth, null, {
        fit: 'cover',
        position: 'top',
      })
      .toFile(thumbPath);

    console.log(`  Thumb: ${thumbPath}`);
  } catch (error) {
    console.error(`  ERROR capturing ${exampleId}:`, error);
    throw error;
  }
}

async function generateScreenshots() {
  console.log('Starting screenshot generation...');
  console.log(`Dev server: ${CONFIG.devServerUrl}`);
  console.log(`Output: ${CONFIG.outputDir}`);
  console.log('');

  await ensureOutputDir();

  const examples = await loadExamples();
  console.log(`Found ${examples.length} examples to capture\n`);

  let browser: Browser | null = null;

  try {
    browser = await chromium.launch();
    const page = await browser.newPage({
      viewport: CONFIG.viewport,
      deviceScaleFactor: 2, // Retina quality
    });

    for (const example of examples) {
      await captureExample(page, example.id, example.name);
    }

    console.log('\nDone! All screenshots generated.');
  } catch (error) {
    console.error('\nScreenshot generation failed:', error);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Run
generateScreenshots();
