import { describe, it, expect } from 'vitest';
import { getMonthStone } from './monthStone';

describe('getMonthStone', () => {
    it('should return Garnet for January', () => {
        const date = new Date('2024-01-15');
        const result = getMonthStone(date);
        expect(result.id).toBe('totem-1');
        expect(result.name).toBe('Гранат');
    });

    it('should return Turquoise for December', () => {
        const date = new Date('2024-12-01');
        const result = getMonthStone(date);
        expect(result.id).toBe('totem-12');
        expect(result.name).toBe('Бирюза');
    });
});
