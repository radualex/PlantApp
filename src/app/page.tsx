import type { Metadata } from 'next';

// Components
import LandingScreen from '@/containers/LandingScreen';

const DESCRIPTION = 'Sprout identifies your houseplants from a photo, then keeps seasonal watering, fertilising and repotting dates for every pot.';

export const metadata: Metadata = {
    title: {
        absolute: 'Sprout — know what each plant needs today'
    },
    description: DESCRIPTION,
    alternates: {
        canonical: '/'
    },
    openGraph: {
        type: 'website',
        url: '/',
        siteName: 'Sprout',
        title: 'Sprout — know what each plant needs today',
        description: DESCRIPTION,
        images: [{
            url: '/images/og.png',
            width: 1200,
            height: 630,
            alt: 'Sprout — know what each plant needs today'
        }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sprout — know what each plant needs today',
        description: DESCRIPTION,
        images: ['/images/og.png']
    }
};

const LandingPage = () => {
    return <LandingScreen />;
};

export default LandingPage;
