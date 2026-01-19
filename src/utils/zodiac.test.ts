import { describe, it, expect } from 'vitest';
import { getZodiacStone } from './zodiac';

describe('getZodiacStone', () => {
    it('should return Aries for March 21', () => {
        const date = new Date('2024-03-21');
        const result = getZodiacStone(date);
        expect(result.id).toBe('guardian-Aries');
        expect(result.name).toBe('Красная Яшма');
    });

    it('should return Aries for April 19', () => {
        const date = new Date('2024-04-19');
        const result = getZodiacStone(date);
        expect(result.id).toBe('guardian-Aries');
    });

    it('should return Aquarius for January 20', () => {
        const date = new Date('2024-01-20');
        const result = getZodiacStone(date);
        expect(result.id).toBe('guardian-Aquarius');
        expect(result.name).toBe('Аметист');
    });

    it('should return Pisces for February 29 (Leap Year)', () => {
        const date = new Date('2024-02-29');
        const result = getZodiacStone(date);
        expect(result.id).toBe('guardian-Pisces');
        expect(result.name).toBe('Аквамарин');
    });

    it('should return Capricorn for December 31', () => {
        const date = new Date('2024-12-31');
        const result = getZodiacStone(date);
        expect(result.id).toBe('guardian-Capricorn');
        expect(result.name).toBe('Оникс');
    });
});
