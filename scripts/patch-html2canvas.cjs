const fs = require('fs');
const path = require('path');

const filesToPatch = [
  path.join(__dirname, '../node_modules/html2canvas/dist/html2canvas.esm.js'),
  path.join(__dirname, '../node_modules/html2canvas/dist/html2canvas.js'),
  path.join(__dirname, '../node_modules/html2canvas/dist/html2canvas.min.js'),
  path.join(__dirname, '../node_modules/html2canvas/dist/lib/css/types/color.js')
];

let patchedCount = 0;

for (const file of filesToPatch) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');

  // Replace throw new Error("Attempting to parse an unsupported color function ...") with return COLORS.TRANSPARENT or 0
  const needle1 = 'throw new Error("Attempting to parse an unsupported color function \\"" + value.name + "\\"");';
  const needle2 = 'throw new Error(\"Attempting to parse an unsupported color function \\\"\"+value.name+\"\\\"\")';
  const needle3 = 'throw new Error(`Attempting to parse an unsupported color function "${value.name}"`);';

  if (content.includes(needle1)) {
    content = content.replace(
      needle1,
      'return (typeof COLORS !== "undefined" && COLORS.TRANSPARENT) || 0;'
    );
    fs.writeFileSync(file, content, 'utf8');
    patchedCount++;
    console.log(`Patched ${file} (variant 1)`);
  } else if (content.includes(needle2)) {
    content = content.replace(
      needle2,
      'return (typeof COLORS !== "undefined" && COLORS.TRANSPARENT) || 0'
    );
    fs.writeFileSync(file, content, 'utf8');
    patchedCount++;
    console.log(`Patched ${file} (variant 2)`);
  } else if (content.includes(needle3)) {
    content = content.replace(
      needle3,
      'return (typeof COLORS !== "undefined" && COLORS.TRANSPARENT) || 0;'
    );
    fs.writeFileSync(file, content, 'utf8');
    patchedCount++;
    console.log(`Patched ${file} (variant 3)`);
  }
}

console.log(`html2canvas patch complete. Patched ${patchedCount} files.`);
