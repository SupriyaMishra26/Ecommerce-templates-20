const fs = require('fs');
const path = require('path');

// Broken UTF-8 character patterns to fix
const fixes = [
  { broken: /ðŸ"\¦/g, fixed: '📦' },
  { broken: /ðŸ'/g, fixed: '👁' },
  { broken: /â€"/g, fixed: '–' },
  { broken: /â€º/g, fixed: '›' },
  { broken: /â€¦/g, fixed: '…' },
  { broken: /â€¢/g, fixed: '•' },
  { broken: /â†'/g, fixed: '→' },
  { broken: /â˜…/g, fixed: '★' },
  { broken: /â„¢/g, fixed: '™' },
  { broken: /Â/g, fixed: '' }
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf-8');
      let changed = false;
      
      fixes.forEach(fix => {
        if (fix.broken.test(content)) {
          content = content.replace(fix.broken, fix.fixed);
          changed = true;
        }
      });
      
      if (changed) {
        fs.writeFileSync(filePath, content, 'utf-8');
      }
    }
  });
}

// Start with e01-e19
for (let i = 1; i <= 19; i++) {
  const templateDir = path.join(__dirname, `e${String(i).padStart(2, '0')}`);
  if (fs.existsSync(templateDir)) {
    processDirectory(templateDir);
  }
}

console.log('Final encoding fix complete!');
