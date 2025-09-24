const fs = require('fs');
const path = require('path');
const convert = require('heic-convert');

async function convertHeic(inputFile, outputFormat = 'jpg') {
  try {
    const inputPath = path.join('input', inputFile);
    const outputDir = 'output';
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir);
    }
    
    const inputBuffer = fs.readFileSync(inputPath);
    const outputBuffer = await convert({
      buffer: inputBuffer,
      format: outputFormat === 'jpg' ? 'JPEG' : 'PNG',
      quality: outputFormat === 'jpg' ? 0.9 : undefined
    });
    
    const baseName = path.parse(inputFile).name;
    const outputPath = path.join(outputDir, `${baseName}.${outputFormat}`);
    
    fs.writeFileSync(outputPath, outputBuffer);
    
    console.log(`✅ ${inputFile} → ${baseName}.${outputFormat}`);
  } catch (error) {
    console.error(`❌ Error with ${inputFile}:`, error.message);
  }
}

function getHeicFiles() {
  try {
    return fs.readdirSync('input').filter(file => 
      file.toLowerCase().endsWith('.heic')
    );
  } catch (error) {
    console.error('❌ Could not read input folder');
    return [];
  }
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage options:');
    console.log('  node convert.js file1.heic file2.heic [format]');
    console.log('  node convert.js all [format]');
    console.log('  node convert.js list  (to see available files)');
    console.log('\nFormat: jpg (default) or png');
    return;
  }
  
  const format = args[args.length - 1] === 'png' ? 'png' : 'jpg';
  const fileArgs = format === args[args.length - 1] ? args.slice(0, -1) : args;
  
  if (fileArgs[0] === 'list') {
    const files = getHeicFiles();
    console.log('\n📁 HEIC files in input folder:');
    files.forEach((file, index) => console.log(`  ${index + 1}. ${file}`));
    return;
  }
  
  if (fileArgs[0] === 'all') {
    const files = getHeicFiles();
    console.log(`🔄 Converting ${files.length} files to ${format.toUpperCase()}...\n`);
    
    for (const file of files) {
      await convertHeic(file, format);
    }
    return;
  }
  
  // Convert specified files
  console.log(`🔄 Converting to ${format.toUpperCase()}...\n`);
  for (const file of fileArgs) {
    await convertHeic(file, format);
  }
}

main();