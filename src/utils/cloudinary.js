/**
 * Cloudinary utility functions
 * Provides helper functions to get Cloudinary URLs for images
 */

// Import mapping file (will be populated after running upload script)
// This will be loaded at build time by Gatsby
let imageMapping = {};

// Try to load mapping - Gatsby will handle this at build time
if (typeof window === 'undefined') {
  // Node.js/SSR context
  try {
    imageMapping = require('./cloudinary-mapping.json');
  } catch (e) {
    // Mapping file not found - that's okay, will use fallback
  }
} else {
  // Browser context - mapping should be available via webpack
  // We'll load it dynamically if needed
  try {
    imageMapping = require('./cloudinary-mapping.json');
  } catch (e) {
    // Not available in browser - will use constructed URLs
  }
}

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = process.env.GATSBY_CLOUDINARY_CLOUD_NAME || '';
const CLOUDINARY_BASE_URL = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;

/**
 * Get Cloudinary URL from mapping or construct it
 * @param {string} imagePath - The relative path to the image (e.g., 'src/images/homePage/hdfc.png')
 * @param {object} options - Cloudinary transformation options
 * @returns {string} Cloudinary URL
 */
export const getCloudinaryUrl = (imagePath, options = {}) => {
  // Normalize path for lookup
  const normalizedPath = imagePath.replace(/^\/+/, '').replace(/\\/g, '/');
  
  // Try to get from mapping first
  if (imageMapping[normalizedPath]) {
    let url = imageMapping[normalizedPath];
    
    // Apply transformations if provided
    if (Object.keys(options).length > 0) {
      const transformations = [];
      if (options.width) transformations.push(`w_${options.width}`);
      if (options.height) transformations.push(`h_${options.height}`);
      if (options.quality) transformations.push(`q_${options.quality}`);
      if (options.format) transformations.push(`f_${options.format}`);
      if (options.crop) transformations.push(`c_${options.crop}`);
      
      if (transformations.length > 0) {
        // Insert transformations into Cloudinary URL
        const transformString = transformations.join(',') + '/';
        url = url.replace('/image/upload/', `/image/upload/${transformString}`);
      }
    }
    
    return url;
  }
  
  // Fallback: construct URL if mapping not available
  if (!CLOUDINARY_CLOUD_NAME) {
    console.warn('Cloudinary cloud name not configured. Using local path.');
    return imagePath;
  }
  
  // Build transformation string
  const transformations = [];
  if (options.width) transformations.push(`w_${options.width}`);
  if (options.height) transformations.push(`h_${options.height}`);
  if (options.quality) transformations.push(`q_${options.quality}`);
  if (options.format) transformations.push(`f_${options.format}`);
  if (options.crop) transformations.push(`c_${options.crop}`);
  
  const transformString = transformations.length > 0 
    ? `${transformations.join(',')}/` 
    : '';
  
  // Extract folder structure from path
  const pathParts = normalizedPath.split('/');
  const fileName = pathParts[pathParts.length - 1];
  const folder = pathParts.slice(0, -1).join('/');
  const publicId = folder ? `${folder}/${fileName.replace(/\.[^/.]+$/, '')}` : fileName.replace(/\.[^/.]+$/, '');
  
  return `${CLOUDINARY_BASE_URL}/${transformString}${publicId}`;
};

/**
 * Get Cloudinary URL for images imported from src/images
 * @param {string} relativePath - Relative path from src/images (e.g., 'homePage/hdfc.png')
 * @param {object} options - Cloudinary transformation options
 * @returns {string} Cloudinary URL
 */
export const getImageUrl = (relativePath, options = {}) => {
  const imagePath = `src/images/${relativePath}`;
  return getCloudinaryUrl(imagePath, options);
};

/**
 * Get Cloudinary URL for images in static directory
 * @param {string} relativePath - Relative path from static (e.g., 'banner-bg.webp')
 * @param {object} options - Cloudinary transformation options
 * @returns {string} Cloudinary URL
 */
export const getStaticImageUrl = (relativePath, options = {}) => {
  const imagePath = `static/${relativePath}`;
  return getCloudinaryUrl(imagePath, options);
};

/**
 * Get Cloudinary URL from a local import path
 * This handles paths like '../../images/homePage/hdfc.png'
 * @param {string} importPath - Import path from component
 * @param {object} options - Cloudinary transformation options
 * @returns {string} Cloudinary URL
 */
export const getUrlFromImportPath = (importPath, options = {}) => {
  // Normalize the import path - remove relative path markers
  let normalized = importPath
    .replace(/\\/g, '/')
    .replace(/^(\.\/)+/, '')
    .replace(/^(\.\.\/)+/, '');
  
  // Strip leading slash for absolute paths (e.g., "/images/foo.png")
  normalized = normalized.replace(/^\/+/, '');
  
  // Convert to full path format used in mapping file
  // "../../images/homePage/hdfc.png" -> "src/images/homePage/hdfc.png"
  // "../../newDesignImages/homepage/back_black.svg" -> "src/newDesignImages/homepage/back_black.svg"
  if (normalized.startsWith('images/') || normalized.startsWith('newDesignImages/')) {
    normalized = `src/${normalized}`;
  }
  
  // Try to get from mapping first
  if (imageMapping[normalized]) {
    let url = imageMapping[normalized];
    
    // Apply transformations if provided
    if (Object.keys(options).length > 0) {
      const transformations = [];
      if (options.width) transformations.push(`w_${options.width}`);
      if (options.height) transformations.push(`h_${options.height}`);
      if (options.quality) transformations.push(`q_${options.quality}`);
      if (options.format) transformations.push(`f_${options.format}`);
      if (options.crop) transformations.push(`c_${options.crop}`);
      
      if (transformations.length > 0) {
        const transformString = transformations.join(',') + '/';
        url = url.replace('/image/upload/', `/image/upload/${transformString}`);
      }
    }
    
    return url;
  }
  
  // Fallback: use the getCloudinaryUrl function
  return getCloudinaryUrl(normalized, options);
};

export default {
  getCloudinaryUrl,
  getImageUrl,
  getStaticImageUrl,
  getUrlFromImportPath,
};

