const pptxgen = require('pptxgenjs');
const html2pptx = require('C:/Users/Yanfq/.agents/skills/powerpoint/scripts/html2pptx');
const path = require('path');

const slidesDir = 'c:/Users/个人文件/个人学业/大创/slides';

async function createPresentation() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'CELLO Research Team';
  pptx.title = 'CELLO太阳能电池缺陷表征技术';

  const slideFiles = [
    'slide_01_title.html',
    'slide_02_background.html',
    'slide_03_principle.html',
    'slide_04_setup.html',
    'slide_05_rser.html',
    'slide_06_lifetime.html',
    'slide_07_multilaser.html',
    'slide_08_rings.html',
    'slide_09_summary.html',
    'slide_10_refs.html'
  ];

  for (const file of slideFiles) {
    const filePath = path.join(slidesDir, file);
    console.log(`Processing: ${file}`);
    await html2pptx(filePath, pptx, { tmpDir: process.env.TEMP || 'C:/Users/Yanfq/AppData/Local/Temp' });
    console.log(`  -> Done`);
  }

  const outputPath = 'c:/Users/个人文件/个人学业/大创/CELLO_太阳能电池缺陷表征技术_v2.pptx';
  await pptx.writeFile({ fileName: outputPath });
  console.log(`\nPresentation saved to: ${outputPath}`);
}

createPresentation().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
