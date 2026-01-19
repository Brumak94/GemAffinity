import type { Stone } from './types';

export const getMonthStone = (date: Date): Stone => {
    const month = date.getMonth() + 1;

    const stones: Record<number, Partial<Stone>> = {
        1: { name: 'Гранат', properties: 'Верность и сила', color: '#7B241C', imageUrl: '/stones/red_jasper.png' },
        2: { name: 'Аметист', properties: 'Мир и искренность', color: '#5B2C6F', imageUrl: '/stones/amethyst.png' },
        3: { name: 'Аквамарин', properties: 'Мужество и защита', color: '#AED6F1', imageUrl: '/stones/aquamarine.png' },
        4: { name: 'Алмаз', properties: 'Чистота и невинность', color: '#F4F6F7', imageUrl: '/stones/diamond.png' },
        5: { name: 'Изумруд', properties: 'Любовь и возрождение', color: '#1D8348', imageUrl: '/stones/agate.png' },
        6: { name: 'Жемчуг', properties: 'Счастье и долголетие', color: '#FDFEFE', imageUrl: '/stones/onyx.png' },
        7: { name: 'Рубин', properties: 'Страсть и энергия', color: '#943126', imageUrl: '/stones/red_jasper.png' },
        8: { name: 'Перидот', properties: 'Успех и процветание', color: '#A9DFBF', imageUrl: '/stones/peridot.png' },
        9: { name: 'Сапфир', properties: 'Истина и мудрость', color: '#21618C', imageUrl: '/stones/lapis_lazuli.png' },
        10: { name: 'Опал', properties: 'Надежда и творчество', color: '#F5CBA7', imageUrl: '/stones/rose_quartz.png' },
        11: { name: 'Топаз', properties: 'Радость и богатство', color: '#F7DC6F', imageUrl: '/stones/topaz.png' },
        12: { name: 'Бирюза', properties: 'Удача и победа', color: '#85C1E9', imageUrl: '/stones/turquoise.png' },
    };

    const data = stones[month];
    return {
        id: `totem-${month}`,
        name: data.name!,
        category: 'Ваш Камень-Тотем',
        type: 'totem',
        description: `Традиция почитания камней месяца уходит корнями в глубокую древность. ${data.name} — это ваш природный талисман, подаренный самим циклом времен года. Он гармонизирует ваше внутреннее состояние с ритмами природы.`,
        properties: data.properties!,
        imageUrl: data.imageUrl!,
        color: data.color!,
    };
};
