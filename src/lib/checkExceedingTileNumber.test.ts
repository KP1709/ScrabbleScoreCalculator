import { describe, expect, test } from 'vitest';
import { checkForExceedingTileNumber } from './checkExceedingTileNumber';

describe('checkForExceedingTileNumber', () => {
    test('returns false for a word that is producable', () => {
        const result = checkForExceedingTileNumber('hello');
        expect(result).toBe(false);
    });

    test('returns true for a word that is not producable', () => {
        const result = checkForExceedingTileNumber('knickknacks');
        expect(result).toBe(true);
    });
});

