import type { Stone } from './types';

export const getLifePathStone = (date: Date): Stone => {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    const sumDigits = (n: number): number => {
        return n.toString().split('').reduce((acc, d) => acc + parseInt(d), 0);
    };

    // Расчет числа жизненного пути: суммируем цифры дня, месяца и года до получения однозначного числа (1-9)
    // Либо до мастер-числа (11, 22, 33), которые в нумерологии имеют особое значение
    let total = sumDigits(day) + sumDigits(month) + sumDigits(year);
    while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
        total = sumDigits(total);
    }

    const stones: Record<number, Partial<Stone>> = {
        1: { name: 'Авантюрин', properties: 'Лидерство и созидание', color: '#27AE60', imageUrl: '/stones/aventurine.png' },
        2: { name: 'Лабрадорит', properties: 'Гармония и интуиция', color: '#34495E', imageUrl: '/stones/labradorite.png' },
        3: { name: 'Пирит', properties: 'Рост и изобилие', color: '#F1C40F', imageUrl: '/stones/pyrite.png' },
        4: { name: 'Гематит', properties: 'Устойчивость и логика', color: '#7F8C8D', imageUrl: '/stones/hematite.png' },
        5: { name: 'Амазонит', properties: 'Свобода и удача', color: '#48C9B0', imageUrl: '/stones/amazonite.png' },
        6: { name: 'Нефрит', properties: 'Красота и здоровье', color: '#16A085', imageUrl: '/stones/agate.png' },
        7: { name: 'Горный Хрусталь', properties: 'Истина и духовность', color: '#FDFEFE', imageUrl: '/stones/clear_quartz.png' },
        8: { name: 'Шунгит', properties: 'Карма и порядок', color: '#17202A', imageUrl: '/stones/onyx.png' },
        9: { name: 'Гранат', properties: 'Сила и трансформация', color: '#922B21', imageUrl: '/stones/red_jasper.png' },
    };

    // Для текущей версии MVP приводим мастер-числа к однозначным для сопоставления с базой камней
    const lp = total > 9 ? sumDigits(total) : total;
    const data = stones[lp] || stones[1];

    return {
        id: `destiny-${lp}`,
        name: data.name!,
        category: 'Ваш Камень Судьбы',
        type: 'destiny',
        description: `Число вашего жизненного пути — ${lp}. Это число определяет вашу судьбу и предназначение. ${data.name} является вашим нумерологическим проводником, помогая реализовать заложенный потенциал.`,
        properties: data.properties!,
        imageUrl: data.imageUrl!,
        color: data.color!,
    };
};
