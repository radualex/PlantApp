import { Bell, Camera, Droplets, RefreshCw } from 'lucide-react';

// Types
import { type Feature } from './types';

export const FEATURES: Feature[] = [{
    title: 'Identify it from a photo',
    text: 'Photograph a plant and Sprout names the species, then builds that plant\'s schedule from it.',
    icon: Camera
}, {
    title: 'Schedules that follow the year',
    text: 'Watering and fertilising intervals change with the season instead of repeating one fixed timer.',
    icon: RefreshCw
}, {
    title: 'The exact amount of water',
    text: 'How many millilitres that specific pot needs, so you stop guessing and stop drowning it.',
    icon: Droplets
}, {
    title: 'Reminders when it is due',
    text: 'Push notifications arrive when something needs doing, with the app closed.',
    icon: Bell
}];
