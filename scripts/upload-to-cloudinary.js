/**
 * Script to upload all static images to Cloudinary
 * 
 * Usage: node scripts/upload-to-cloudinary.js
 * 
 * Requires environment variables:
 * - CLOUDINARY_CLOUD_NAME
 * - CLOUDINARY_API_KEY
 * - CLOUDINARY_API_SECRET
 */

// Load environment variables from .env or .env.development
require('dotenv').config();
// Also try to load .env.development if it exists
const fs = require('fs');
const path = require('path');
if (fs.existsSync(path.join(__dirname, '../.env.development'))) {
  require('dotenv').config({ path: path.join(__dirname, '../.env.development') });
}

const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Directories to upload
const IMAGE_DIRECTORIES = [
  { local: path.join(__dirname, '../src/images'), remote: 'images' },
  { local: path.join(__dirname, '../src/newDesignImages'), remote: 'images/src' },
  { local: path.join(__dirname, '../static'), remote: 'static' },
];

const UPLOAD_ONLY = process.env.CLOUDINARY_UPLOAD_ONLY;
const EFFECTIVE_DIRECTORIES = UPLOAD_ONLY
  ? IMAGE_DIRECTORIES.filter(({ local, remote }) =>
      local.endsWith(UPLOAD_ONLY) || remote === UPLOAD_ONLY
    )
  : IMAGE_DIRECTORIES;

// Image extensions to upload
const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif'];

// Store mapping of local paths to Cloudinary URLs
const mappingPath = path.join(__dirname, '../src/utils/cloudinary-mapping.json');
let imageMapping = {};
if (fs.existsSync(mappingPath)) {
  try {
    imageMapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));
  } catch (error) {
    console.warn('Warning: Could not read existing mapping file. Starting fresh.');
  }
}

/**
 * Recursively get all image files in a directory
 */
function getAllImageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      getAllImageFiles(filePath, fileList);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (IMAGE_EXTENSIONS.includes(ext)) {
        fileList.push(filePath);
      }
    }
  });
  
  return fileList;
}

/**
 * Upload a single file to Cloudinary
 */
async function uploadFile(localPath, remoteFolder) {
  try {
    const relativePath = path.relative(path.join(__dirname, '..'), localPath);
    const fileName = path.basename(localPath);
    const dirName = path.dirname(relativePath).replace(/\\/g, '/');
    
  // Create public_id: remoteFolder/dirName/fileName (without extension)
  // Special case: when remote is images/src, trim leading "src/" from dirName
  const trimmedDirName =
    remoteFolder.startsWith('images/src') ? dirName.replace(/^src\//, '') : dirName;
  const publicId = `${remoteFolder}/${trimmedDirName}/${path.parse(fileName).name}`;
    
    console.log(`Uploading: ${relativePath} -> ${publicId}`);
    
    const result = await cloudinary.uploader.upload(localPath, {
      public_id: publicId,
      overwrite: false,
      resource_type: 'auto',
    });
    
    // Store mapping: relative path -> Cloudinary URL
    imageMapping[relativePath] = result.secure_url;
    
    console.log(`✓ Uploaded: ${result.secure_url}`);
    return result;
  } catch (error) {
    console.error(`✗ Error uploading ${localPath}:`, error.message);
    return null;
  }
}

/**
 * Main upload function
 */
async function uploadAllImages() {
  console.log('Starting Cloudinary upload...\n');
  
  // Verify Cloudinary configuration
  if (!process.env.CLOUDINARY_CLOUD_NAME || 
      !process.env.CLOUDINARY_API_KEY || 
      !process.env.CLOUDINARY_API_SECRET) {
    console.error('Error: Cloudinary credentials not found in environment variables.');
    console.error('Please set: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET');
    process.exit(1);
  }
  
  const allFiles = [];
  
  // Collect all image files
  EFFECTIVE_DIRECTORIES.forEach(({ local, remote }) => {
    if (fs.existsSync(local)) {
      const files = getAllImageFiles(local);
      allFiles.push(...files.map(file => ({ file, remote })));
    } else {
      console.warn(`Directory not found: ${local}`);
    }
  });
  
  console.log(`Found ${allFiles.length} image files to upload.\n`);
  
  // Upload files in batches to avoid rate limits
  const BATCH_SIZE = 5;
  for (let i = 0; i < allFiles.length; i += BATCH_SIZE) {
    const batch = allFiles.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(({ file, remote }) => uploadFile(file, remote)));
    
    // Small delay between batches
    if (i + BATCH_SIZE < allFiles.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  // Save mapping to file
  fs.writeFileSync(
    mappingPath,
    JSON.stringify(imageMapping, null, 2),
    'utf8'
  );
  
  console.log(`\n✓ Upload complete!`);
  console.log(`✓ Mapping saved to: ${mappingPath}`);
  console.log(`\nTotal images uploaded: ${Object.keys(imageMapping).length}`);
}

// Run the upload
uploadAllImages().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});


