import { getZodiacStone } from './zodiac';
import { getLifePathStone } from './numerology';
import { getMonthStone } from './monthStone';
import type { UserResults } from './types';

export const calculateStones = (birthDate: string): UserResults => {
    const date = new Date(birthDate);
    return {
        birthDate,
        stones: {
            guardian: getZodiacStone(date),
            destiny: getLifePathStone(date),
            totem: getMonthStone(date),
        }
    };
};
