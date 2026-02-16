import { Trainer } from '@/types';

export const trainers: Trainer[] = [
    {
        id: '1',
        name: {
            en: 'Osama Youssef',
            ar: 'أسامة يوسف',
        },
        role: {
            en: 'Head Coach',
            ar: 'المدرب الرئيسي',
        },
        experience: 12,
        image: 'https://thelenslounge.com/wp-content/uploads/2024/07/posing-women-in-photos.jpg',
        specialties: {
            en: ['Strength Training', 'HIIT', 'Bodybuilding'],
            ar: ['تدريب القوة', 'التمارين المكثفة', 'كمال الأجسام'],
        },
        bio: {
            en: 'Former professional athlete with over a decade of coaching experience. Specializes in transforming beginners into fitness enthusiasts.',
            ar: 'رياضي محترف سابق مع أكثر من عقد من الخبرة في التدريب. متخصص في تحويل المبتدئين إلى عشاق اللياقة البدنية.',
        },
    }
    
];
