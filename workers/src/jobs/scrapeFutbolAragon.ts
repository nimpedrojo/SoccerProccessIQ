import * as cheerio from 'cheerio';
import { chromium, devices } from 'playwright';
import { logger } from '../../../services/src/logger'
/** Params de scraping */
type Params = { temporada?: string; categoria?: string; jornada?: number };

export async function scrapeFutbolAragon(params: Params) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ ...devices['Desktop Chrome'] });
  const page = await context.newPage();

  // TODO: Construir URL real con parámetros
  const url = 'https://www.futbolaragon.com/'; // placeholder
  await page.route('**/*', (route) => {
    const type = route.request().resourceType();
    if (['image','font','media','stylesheet'].includes(type)) return route.abort();
    route.continue();
  });

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  // TODO: espera de selectores reales de tabla de partidos
  const html = await page.content();
  const $ = cheerio.load(html);
  logger.info($); // placeholder
  // TODO: parseo real; devolver ejemplo por ahora
  const result = {
    meta: { ...params, fetchedAt: new Date().toISOString(), url },
    matches: []
  };

  await browser.close();
  return result;
}