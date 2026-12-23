/**
 * CloudinaryImage component - Wrapper for StaticImage that uses Cloudinary
 * 
 * Usage:
 * <CloudinaryImage src="../../images/homePage/hdfc.png" alt="HDFC" />
 * 
 * Supports most StaticImage props, but uses Cloudinary URLs instead
 */

import React from 'react';
import { getUrlFromImportPath } from '../utils/cloudinary';

const CloudinaryImage = ({ 
  src, 
  alt, 
  className, 
  imgStyle,
  ...props 
}) => {
  // Get Cloudinary URL
  const cloudinaryUrl = getUrlFromImportPath(src);
  
  // Use Cloudinary whenever a real Cloudinary URL is available
  const useCloudinary =
    typeof cloudinaryUrl === 'string' &&
    cloudinaryUrl !== src &&
    /^https?:\/\//.test(cloudinaryUrl);
  
  if (useCloudinary) {
    // Use regular img tag with Cloudinary URL
    // Note: Some StaticImage features like placeholder won't work with regular img
    return (
      <img
        src={cloudinaryUrl}
        alt={alt || ''}
        className={className}
        style={imgStyle}
        loading="lazy"
        {...props}
      />
    );
  }
  
  // Fallback to regular img because StaticImage requires a literal src at build time
  return (
    <img
      src={src}
      alt={alt || ''}
      className={className}
      style={imgStyle}
      loading="lazy"
      {...props}
    />
  );
};

export default CloudinaryImage;

