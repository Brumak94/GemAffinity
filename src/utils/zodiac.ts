import type { Stone } from './types';

export const getZodiacStone = (date: Date): Stone => {
    const month = date.getMonth() + 1;
    const day = date.getDate();

    let sign = '';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) sign = 'Capricorn';
    else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) sign = 'Aquarius';
    else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) sign = 'Pisces';
    else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) sign = 'Aries';
    else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) sign = 'Taurus';
    else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) sign = 'Gemini';
    else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) sign = 'Cancer';
    else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) sign = 'Leo';
    else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) sign = 'Virgo';
    else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) sign = 'Libra';
    else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) sign = 'Scorpio';
    else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) sign = 'Sagittarius';

    const stones: Record<string, Partial<Stone>> = {
        Aries: { name: 'Красная Яшма', properties: 'Сила и решительность', color: '#C0392B', imageUrl: '/stones/red_jasper.png' },
        Taurus: { name: 'Розовый Кварц', properties: 'Любовь и гармония', color: '#FADBD8', imageUrl: '/stones/rose_quartz.png' },
        Gemini: { name: 'Агат', properties: 'Баланс и общение', color: '#F1C40F', imageUrl: '/stones/agate.png' },
        Cancer: { name: 'Лунный Камень', properties: 'Интуиция и защита', color: '#EBF5FB', imageUrl: '/stones/moonstone.png' },
        Leo: { name: 'Тигровый Глаз', properties: 'Уверенность и удача', color: '#D35400', imageUrl: '/stones/tigers_eye.png' },
        Virgo: { name: 'Сердолик', properties: 'Творчество и стабильность', color: '#E67E22', imageUrl: '/stones/carnelian.png' },
        Libra: { name: 'Лазурит', properties: 'Мудрость и истина', color: '#2980B9', imageUrl: '/stones/lapis_lazuli.png' },
        Scorpio: { name: 'Обсидиан', properties: 'Защита и трансформация', color: '#1A1A1A', imageUrl: '/stones/obsidian.png' },
        Sagittarius: { name: 'Бирюза', properties: 'Успех и вдохновение', color: '#1ABC9C', imageUrl: '/stones/turquoise.png' },
        Capricorn: { name: 'Оникс', properties: 'Дисциплина и воля', color: '#34495E', imageUrl: '/stones/onyx.png' },
        Aquarius: { name: 'Аметист', properties: 'Ясность и духовность', color: '#9B59B6', imageUrl: '/stones/amethyst.png' },
        Pisces: { name: 'Аквамарин', properties: 'Мир и очищение', color: '#AED6F1', imageUrl: '/stones/aquamarine.png' },
    };

    const data = stones[sign];
    return {
        id: `guardian-${sign}`,
        name: data.name!,
        category: 'Ваш Камень-Хранитель',
        type: 'guardian',
        description: `Как представитель знака ${sign}, вы обладаете уникальной космической связью с этим камнем. ${data.name} резонирует с вашей энергетикой, усиливая природные таланты и оберегая от внешнего негатива.`,
        properties: data.properties!,
        imageUrl: data.imageUrl!,
        color: data.color!,
    };
};
