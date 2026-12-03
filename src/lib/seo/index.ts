const FALLBACK_SITE_URL = 'https://sprout.radualex.me';

export const getSiteUrl = (): string => {
    const configured = process.env.BETTER_AUTH_URL;

    return configured?.length ? configured : FALLBACK_SITE_URL;
};
