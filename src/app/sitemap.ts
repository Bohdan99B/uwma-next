import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';
import { implementedPaths } from '@/data/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  return implementedPaths.map((path) => ({
    url: `${siteConfig.url}${path === '/' ? '' : path}`,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
