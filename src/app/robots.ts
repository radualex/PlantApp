import type { MetadataRoute } from 'next';

// Lib
import { getSiteUrl } from '@/lib/seo';

const robots = (): MetadataRoute.Robots => {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/plants', '/care', '/identify', '/settings', '/reset-password', '/forgot-password']
        },
        sitemap: `${getSiteUrl()}/sitemap.xml`
    };
};

export default robots;
