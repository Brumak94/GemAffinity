import { describe, it, expect } from 'vitest';
import { getLifePathStone } from './numerology';

describe('getLifePathStone', () => {
    it('should return correct stone for 01-01-2000 (LP 4)', () => {
        const date = new Date('2000-01-01');
        const result = getLifePathStone(date);
        expect(result.id).toBe('destiny-4');
        expect(result.name).toBe('Гематит');
    });

    it('should handle complex reductions correctly (LP 5 for 11-11-1999)', () => {
        // 1+1+1+1 + 1+9+9+9 = 4 + 28 = 32 -> 5
        const date = new Date('1999-11-11');
        const result = getLifePathStone(date);
        expect(result.id).toBe('destiny-5');
        expect(result.name).toBe('Амазонит');
    });

    it('should return correct stone for LP 3', () => {
        const date = new Date('1988-02-29'); // 2+9 + 2 + 1+9+8+8 = 11 + 2 + 26 = 39 -> 12 -> 3
        const result = getLifePathStone(date);
        expect(result.id).toBe('destiny-3');
        expect(result.name).toBe('Пирит');
    });
});
