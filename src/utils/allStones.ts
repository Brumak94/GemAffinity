import { getZodiacStone } from './zodiac';
import { getLifePathStone } from './numerology';
import { getMonthStone } from './monthStone';
import type { Stone } from './types';

export const getAllStones = (): Stone[] => {
    const stones: Stone[] = [];
    const seen = new Set<string>();

    const addUnique = (s: Stone) => {
        if (!seen.has(s.name)) {
            stones.push(s);
            seen.add(s.name);
        }
    };

    for (let i = 0; i < 12; i++) {
        addUnique(getMonthStone(new Date(2000, i, 15)));
    }

    const zodiacDates = [
        new Date(2000, 0, 10), new Date(2000, 1, 10), new Date(2000, 2, 10),
        new Date(2000, 3, 10), new Date(2000, 4, 10), new Date(2000, 5, 10),
        new Date(2000, 6, 10), new Date(2000, 7, 10), new Date(2000, 8, 10),
        new Date(2000, 9, 10), new Date(2000, 10, 10), new Date(2000, 11, 10),
    ];
    zodiacDates.forEach(d => addUnique(getZodiacStone(d)));

    const lpDates = [
        new Date(1990, 0, 1), // LP 2
        new Date(1990, 0, 2), // LP 3
        new Date(1990, 0, 3), // LP 4
        new Date(1990, 0, 4), // LP 5
        new Date(1990, 0, 5), // LP 6
        new Date(1990, 0, 6), // LP 7
        new Date(1990, 0, 7), // LP 8
        new Date(1990, 0, 8), // LP 9
        new Date(1990, 0, 9), // LP 1
    ];
    lpDates.forEach(d => addUnique(getLifePathStone(d)));

    return stones;
};
