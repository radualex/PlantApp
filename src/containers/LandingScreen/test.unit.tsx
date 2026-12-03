import type React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

// Components
import LandingScreen from './index';

const props: React.ComponentProps<typeof LandingScreen> = {};

describe('<LandingScreen />', () => {
    it('renders exactly one page heading', () => {
        render(<LandingScreen {...props} />);

        expect(screen.getAllByRole('heading', {
            level: 1
        })).toHaveLength(1);
    });

    it('renders the three section headings', () => {
        render(<LandingScreen {...props} />);

        expect(screen.getByRole('heading', {
            name: 'What it does'
        })).toBeInTheDocument();
        expect(screen.getByRole('heading', {
            name: 'How it works'
        })).toBeInTheDocument();
        expect(screen.getByRole('heading', {
            name: 'Start with one plant'
        })).toBeInTheDocument();
    });

    it('points every create-account link at the sign-up page', () => {
        render(<LandingScreen {...props} />);

        const links = screen.getAllByRole('link', {
            name: 'Create account'
        });

        expect(links).toHaveLength(4);
        expect(links.every((link) => {
            return link.getAttribute('href') === '/signup';
        })).toBe(true);
    });

    it('points every sign-in link at the sign-in page', () => {
        render(<LandingScreen {...props} />);

        const links = screen.getAllByRole('link', {
            name: 'Sign in'
        });

        expect(links).toHaveLength(4);
        expect(links.every((link) => {
            return link.getAttribute('href') === '/login';
        })).toBe(true);
    });
});
