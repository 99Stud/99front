import { describe, expect, it } from 'vitest';

import { mediaFileUrl } from '@lib/media/mediaFileUrl';

const MEDIA_URL = 'https://media.99stud.com';

describe('mediaFileUrl', () => {
  it('serves a file stored at the root of the bucket under its filename', () => {
    expect(mediaFileUrl(MEDIA_URL, '99stud_OG_V2.png')).toBe(
      'https://media.99stud.com/99stud_OG_V2.png',
    );
  });

  it('keeps the folder of a file stored under a prefix', () => {
    expect(mediaFileUrl(MEDIA_URL, 'cover.jpg', 'posts/abc123')).toBe(
      'https://media.99stud.com/posts/abc123/cover.jpg',
    );
  });

  it('encodes characters that would end or split the path', () => {
    expect(mediaFileUrl(MEDIA_URL, 'team photo #1?.png')).toBe(
      'https://media.99stud.com/team%20photo%20%231%3F.png',
    );
  });
});
