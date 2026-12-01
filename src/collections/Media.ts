import type { CollectionConfig } from 'payload';

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    // Only applies in dev: deployed environments serve files straight from R2, so every file is
    // public whatever this says (docs/adr/0001-serve-media-from-r2-custom-domain.md)
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    // Not supported on Workers: there is no sharp to process images
    crop: false,
    focalPoint: false,
  },
};
