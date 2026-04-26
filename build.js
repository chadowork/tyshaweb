const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'input.css');
const outputPath = path.join(__dirname, 'style.css');

const input = fs.readFileSync(inputPath, 'utf8');

postcss([tailwindcss({})])
  .process(input, { 
    from: inputPath, 
    to: outputPath,
    map: { inline: false }
  })
  .then(result => {
    fs.writeFileSync(outputPath, result.css);
    if (result.map) {
      fs.writeFileSync(outputPath + '.map', result.map.toString());
    }
    console.log('Tailwind CSS compiled successfully!');
  })
  .catch(error => {
    console.error('Error building CSS:', error);
    process.exit(1);
  });
