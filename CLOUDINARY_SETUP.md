# Cloudinary Image Hosting Setup

This guide explains how to set up Cloudinary for hosting all static images in the Sukoon project.

## Prerequisites

1. Create a Cloudinary account at https://cloudinary.com
2. Get your Cloudinary credentials:
   - Cloud Name
   - API Key
   - API Secret

## Setup Steps

### 1. Install Dependencies

The Cloudinary package should already be installed. If not, run:

```bash
npm install cloudinary --legacy-peer-deps
```

### 2. Configure Environment Variables

Create or update your `.env` file in the project root with:

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# For Gatsby (prefixed with GATSBY_)
GATSBY_CLOUDINARY_CLOUD_NAME=your-cloud-name
```

### 3. Upload Images to Cloudinary

Run the upload script to upload all images from `src/images/` and `static/`:

```bash
npm run upload-images
```

This script will:
- Upload all images (png, jpg, jpeg, svg, webp, gif) to Cloudinary
- Create a mapping file at `src/utils/cloudinary-mapping.json`
- Preserve the folder structure in Cloudinary

### 4. Update Components to Use Cloudinary

There are three ways to use Cloudinary images:

#### Option A: Using CloudinaryImage Component (Recommended for StaticImage)

Replace `StaticImage` with `CloudinaryImage`:

```jsx
// Before
import { StaticImage } from "gatsby-plugin-image";
<StaticImage src="../../images/homePage/hdfc.png" alt="HDFC" />

// After
import CloudinaryImage from "../components/CloudinaryImage";
<CloudinaryImage src="../../images/homePage/hdfc.png" alt="HDFC" />
```

#### Option B: Using Helper Function for Direct Imports

For components that import images directly:

```jsx
// Before
import LogoPatient from "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png";
<img src={LogoPatient} alt="Logo" />

// After
import LogoPatient from "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png";
import { createCloudinaryImage } from "../../utils/imageHelper";

const cloudinaryUrl = createCloudinaryImage(
  LogoPatient, 
  "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png"
);
<img src={cloudinaryUrl} alt="Logo" />
```

#### Option C: Using Utility Functions Directly

```jsx
import { getImageUrl, getStaticImageUrl } from "../utils/cloudinary";

// For images in src/images/
const url1 = getImageUrl("homePage/hdfc.png");

// For images in static/
const url2 = getStaticImageUrl("banner-bg.webp");
```

## Migration Strategy

Since there are many images in the codebase, you can migrate gradually:

1. **Phase 1**: Upload all images to Cloudinary using the upload script
2. **Phase 2**: Update components one by one, starting with the most important pages
3. **Phase 3**: Test thoroughly to ensure all images load correctly
4. **Phase 4**: Remove local images (optional, keep as backup initially)

## Testing

After uploading images:

1. Check the `src/utils/cloudinary-mapping.json` file to verify all images are mapped
2. Test pages in development mode: `npm run develop`
3. Verify images load from Cloudinary (check Network tab in browser DevTools)
4. Test image transformations if you're using any

## Troubleshooting

### Images not loading from Cloudinary

1. Verify environment variables are set correctly
2. Check that `cloudinary-mapping.json` exists and has entries
3. Ensure Cloudinary cloud name matches in both `.env` variables
4. Check browser console for errors

### Upload script fails

1. Verify Cloudinary credentials are correct
2. Check that you have write permissions in Cloudinary
3. Ensure image directories exist (`src/images/` and `static/`)

### Images still loading locally

1. Make sure `GATSBY_CLOUDINARY_CLOUD_NAME` is set
2. Verify components are using the Cloudinary utilities
3. Clear Gatsby cache: `npm run clean && npm run develop`

## Benefits

- **Performance**: Cloudinary CDN provides fast global image delivery
- **Optimization**: Automatic image optimization and format conversion
- **Transformations**: On-the-fly image resizing, cropping, and format conversion
- **Bandwidth**: Reduces server bandwidth usage
- **Scalability**: Handles traffic spikes automatically

## Notes

- The mapping file (`cloudinary-mapping.json`) is generated automatically
- Images are uploaded with `overwrite: false` to prevent accidental overwrites
- The upload script processes images in batches to avoid rate limits
- Local images remain in the repository as backup



