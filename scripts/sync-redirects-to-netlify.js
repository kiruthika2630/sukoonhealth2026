/**
 * Script to sync redirects from redirects.json to netlify.toml
 * This ensures both Gatsby and Netlify use the same redirects
 * 
 * Usage: node scripts/sync-redirects-to-netlify.js
 */

const fs = require('fs');
const path = require('path');

const redirectsJsonPath = path.join(__dirname, '../redirects.json');
const netlifyTomlPath = path.join(__dirname, '../netlify.toml');

try {
  // Read redirects.json
  const redirectsData = JSON.parse(fs.readFileSync(redirectsJsonPath, 'utf8'));
  
  if (!Array.isArray(redirectsData) || redirectsData.length === 0) {
    console.log('No redirects found in redirects.json');
    process.exit(0);
  }

  // Read netlify.toml
  let netlifyToml = fs.readFileSync(netlifyTomlPath, 'utf8');
  
  // Find the redirects section and SPA fallback
  const redirectsSection = netlifyToml.match(/# 301 Redirects.*?(?=\n# SPA fallback|\n\[\[redirects\]\]|$)/s);
  const spaFallback = netlifyToml.match(/\[\[redirects\]\]\s+from = "\/\*".*?status = 200/s);
  
  // Build new redirects section
  let newRedirectsSection = '# 301 Redirects - Auto-generated from redirects.json\n';
  newRedirectsSection += '# Run: node scripts/sync-redirects-to-netlify.js to update\n\n';
  
  redirectsData.forEach((redirect, index) => {
    if (redirect.from && redirect.to) {
      newRedirectsSection += `[[redirects]]\n`;
      newRedirectsSection += `  from = "${redirect.from}"\n`;
      newRedirectsSection += `  to = "${redirect.to}"\n`;
      newRedirectsSection += `  status = ${redirect.status || 301}\n`;
      if (redirect.force !== false) {
        newRedirectsSection += `  force = true\n`;
      }
      if (redirect.comment) {
        newRedirectsSection += `  # ${redirect.comment}\n`;
      }
      newRedirectsSection += '\n';
    }
  });
  
  // Reconstruct netlify.toml
  const beforeRedirects = netlifyToml.split('# 301 Redirects')[0];
  const spaFallbackText = spaFallback ? spaFallback[0] : `[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200\n`;
  
  const newNetlifyToml = beforeRedirects.trim() + '\n\n' + newRedirectsSection + '\n# SPA fallback - keep this at the end\n' + spaFallbackText;
  
  // Write updated netlify.toml
  fs.writeFileSync(netlifyTomlPath, newNetlifyToml, 'utf8');
  
  console.log(`✓ Synced ${redirectsData.length} redirect(s) to netlify.toml`);
  console.log(`✓ Updated: ${netlifyTomlPath}`);
  
} catch (error) {
  console.error('Error syncing redirects:', error.message);
  process.exit(1);
}

