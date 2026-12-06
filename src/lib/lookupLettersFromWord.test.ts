import { describe, expect, test } from 'vitest';
import { lookupLettersFromWord } from './lookupLettersFromWord';

describe('lookupLettersFromWord', () => {
    test('returns letter properties for a valid lowercase word', () => {
        const result = lookupLettersFromWord('react');

        expect(result).toEqual([
            { id: '0', letter: 'R', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '1', letter: 'E', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '2', letter: 'A', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '3', letter: 'C', originalScore: 3, score: 3, action: 'restore', colour: 'restore-tile-colour' },
            { id: '4', letter: 'T', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
        ]);
    });

    test('returns letter properties for a valid uppercase word', () => {
        const result = lookupLettersFromWord('REACT');

        expect(result).toEqual([
            { id: '0', letter: 'R', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '1', letter: 'E', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '2', letter: 'A', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '3', letter: 'C', originalScore: 3, score: 3, action: 'restore', colour: 'restore-tile-colour' },
            { id: '4', letter: 'T', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
        ]);
    });

    test('returns letter properties for a valid mixed-case word', () => {
        const result = lookupLettersFromWord('rEaCt');

        expect(result).toEqual([
            { id: '0', letter: 'R', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '1', letter: 'E', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '2', letter: 'A', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
            { id: '3', letter: 'C', originalScore: 3, score: 3, action: 'restore', colour: 'restore-tile-colour' },
            { id: '4', letter: 'T', originalScore: 1, score: 1, action: 'restore', colour: 'restore-tile-colour' },
        ]);
    });
});