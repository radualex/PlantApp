import type { Metadata } from 'next';

// Components
import LandingScreen from '@/containers/LandingScreen';

export const metadata: Metadata = {
    title: {
        absolute: 'Sprout — know what each plant needs today'
    },
    description: 'Sprout identifies your houseplants from a photo, then keeps seasonal watering, fertilising and repotting dates for every pot.',
    alternates: {
        canonical: '/'
    }
};

const LandingPage = () => {
    return <LandingScreen />;
};

export default LandingPage;
