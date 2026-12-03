import type { MetadataRoute } from 'next';

// Lib
import { getSiteUrl } from '@/lib/seo';

const sitemap = (): MetadataRoute.Sitemap => {
    return [{
        url: `${getSiteUrl()}/`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1
    }];
};

export default sitemap;
