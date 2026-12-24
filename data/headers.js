// Static header texts now live in lang/vi.js (see lang folder).
// Kept as a compatibility export for any existing imports.
import { vi } from '../lang/vi_';

export const HEADERS = {
  hdr_title: vi.header.title,
  hdr_title_logo: vi.header.subtitle,
  hdr_class: vi.nav.class,
};
