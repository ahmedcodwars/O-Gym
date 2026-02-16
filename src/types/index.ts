export interface Trainer {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    role: {
        en: string;
        ar: string;
    };
    experience: number;
    image: string;
    specialties: {
        en: string[];
        ar: string[];
    };
    bio: {
        en: string;
        ar: string;
    };
}

export interface PricingPlan {
    id: string;
    tier: 'basic' | 'pro' | 'elite';
    popular?: boolean;
}

export interface Testimonial {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    role: {
        en: string;
        ar: string;
    };
    content: {
        en: string;
        ar: string;
    };
    rating: number;
    image: string;
}

export interface Feature {
    id: string;
    icon: string;
    translationKey: string;
}

export type Locale = 'en' | 'ar';


