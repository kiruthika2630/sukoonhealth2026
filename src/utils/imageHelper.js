/**
 * Image helper utility
 * Converts local image imports to Cloudinary URLs
 * 
 * Usage:
 * import LogoPatient from "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png";
 * const cloudinaryUrl = getCloudinaryUrlFromImport(LogoPatient);
 */

import { getUrlFromImportPath } from './cloudinary';

// Store mapping of webpack-imported images to their original paths
// This helps us track which imported image corresponds to which file
const importPathMap = new Map();

/**
 * Get Cloudinary URL from a webpack-imported image
 * @param {string} importedPath - The path returned by webpack import (e.g., '/static/hash.png')
 * @param {string} originalPath - The original import path (e.g., '../../images/homePage/hdfc.png')
 * @returns {string} Cloudinary URL
 */
export const getCloudinaryUrlFromImport = (importedPath, originalPath = null) => {
  // If we have the original path, use it directly (this is the preferred method)
  if (originalPath) {
    return getUrlFromImportPath(originalPath);
  }
  
  // If we have the original path cached, use it
  if (importPathMap.has(importedPath)) {
    const cachedPath = importPathMap.get(importedPath);
    return getUrlFromImportPath(cachedPath);
  }
  
  // Try to extract path from webpack path
  // Webpack paths typically look like: /static/abc123.png or /images/xyz.png
  if (typeof importedPath === 'string') {
    // Check if it's already a Cloudinary URL
    if (importedPath.includes('cloudinary.com')) {
      return importedPath;
    }
    
    // Try to match against known patterns
    const staticMatch = importedPath.match(/\/static\/(.+)$/);
    if (staticMatch) {
      return getUrlFromImportPath(`static/${staticMatch[1]}`);
    }
    
    const imagesMatch = importedPath.match(/\/images\/(.+)$/);
    if (imagesMatch) {
      return getUrlFromImportPath(`images/${imagesMatch[1]}`);
    }
  }
  
  // Fallback: return original path if we can't determine Cloudinary URL
  return importedPath;
};

/**
 * Register an import path mapping
 * @param {string} importedPath - Webpack-imported path
 * @param {string} originalPath - Original import path
 */
export const registerImportPath = (importedPath, originalPath) => {
  importPathMap.set(importedPath, originalPath);
};

/**
 * Create a Cloudinary image URL from a direct import
 * This is a helper for components that import images directly
 * 
 * Example:
 * import LogoPatient from "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png";
 * const cloudinaryUrl = createCloudinaryImage(LogoPatient, "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png");
 */
export const createCloudinaryImage = (importedImage, originalPath) => {
  if (!originalPath) {
    console.warn('createCloudinaryImage: originalPath not provided, using imported path');
    return importedImage;
  }
  
  registerImportPath(importedImage, originalPath);
  return getCloudinaryUrlFromImport(importedImage, originalPath);
};

export default {
  getCloudinaryUrlFromImport,
  registerImportPath,
  createCloudinaryImage,
};


