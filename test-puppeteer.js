const puppeteer = require('puppeteer');

async function testPage() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  // Capture console messages
  page.on('console', msg => {
    console.log(`[BROWSER CONSOLE] ${msg.type().toUpperCase()}: ${msg.text()}`);
  });

  // Capture page errors
  page.on('pageerror', err => {
    console.error('[BROWSER ERROR]', err);
  });

  console.log('Navigating to http://localhost:8090/ ...');
  try {
    await page.goto('http://localhost:8090/Dr. Monika - Booking site.html', {
      waitUntil: 'networkidle0',
      timeout: 10000
    });
    console.log('Navigation completed.');
    
    // Check if #root contains HTML
    const content = await page.evaluate(() => document.getElementById('root').innerHTML);
    console.log('Root HTML length:', content.length);
    if (content.length === 0) {
      console.log('Root is blank!');
    } else {
      console.log('Root has content:', content.substring(0, 200) + '...');
    }
  } catch (err) {
    console.error('Error during navigation:', err);
  } finally {
    await browser.close();
  }
}

testPage();
