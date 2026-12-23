/**
 * Helper script to find and list all StaticImage usages
 * Run this to see which files still need to be updated
 * 
 * Usage: node scripts/update-to-cloudinary.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Finding all StaticImage usages...\n');

try {
  // Use grep to find all files with StaticImage
  const result = execSync('grep -r "StaticImage" src/ --include="*.js" --include="*.jsx" | cut -d: -f1 | sort -u', {
    encoding: 'utf-8',
    cwd: path.join(__dirname, '..')
  });

  const files = result.trim().split('\n').filter(f => f);
  
  console.log(`Found ${files.length} files with StaticImage:\n`);
  files.forEach((file, index) => {
    console.log(`${index + 1}. ${file}`);
  });
  
  console.log('\nTo update these files:');
  console.log('1. Replace: import { StaticImage } from "gatsby-plugin-image";');
  console.log('   With:    import CloudinaryImage from "../CloudinaryImage"; (adjust path as needed)');
  console.log('2. Replace all <StaticImage ... /> with <CloudinaryImage ... />');
  console.log('\nFor direct image imports, use:');
  console.log('import { createCloudinaryImage } from "../../utils/imageHelper";');
  console.log('const imageUrl = createCloudinaryImage(importedImage, "original/path/to/image.png");');
  
} catch (error) {
  console.error('Error:', error.message);
}


