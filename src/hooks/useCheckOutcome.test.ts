import { describe, beforeEach, expect, test, vi } from 'vitest';
import useCheckOutcome from './useCheckOutcome';

const storage = new Map<string, string>();

const sessionStorageMock = {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
        storage.set(key, String(value));
    }),
    // removeItem: vi.fn((key: string) => {
    //     storage.delete(key);
    // }),
    // clear: vi.fn(() => storage.clear()),
};

beforeEach(() => {
    storage.clear();
    vi.stubGlobal('sessionStorage', sessionStorageMock);
});

describe('useCheckOutcome', () => {
    test('returns "valid" for a valid word', async () => {
        sessionStorage.setItem("isWordToBeChecked", 'true');
        sessionStorage.setItem("isStoreSearchHistory", 'true');
        const outcome = await useCheckOutcome('react');
        expect(outcome).toBe('valid');
    });

    test('returns "invalid-tooLong" for a word exceeding the maximum length', async () => {
        const outcome = await useCheckOutcome('counterbalancing');
        expect(outcome).toBe('invalid-tooLong');
    });

    test('returns "invalid-cannotMake" for a valid word that cannot be produced with the available tiles', async () => {
        const outcome = await useCheckOutcome('knickknacks');
        expect(outcome).toBe('invalid-cannotMake');
    });

    test('returns "invalid" for a word with invalid characters', async () => {
        const outcome = await useCheckOutcome('react123');
        expect(outcome).toBe('invalid');
    });

    test('returns "unknown" for a word not found in the dictionary', async () => {
        const outcome = await useCheckOutcome('zeel');
        expect(outcome).toBe('unknown');
    });

    test('returns "valid" for an invalid word with check off', async () => {
        sessionStorage.setItem("isWordToBeChecked", 'false');
        sessionStorage.setItem("isStoreSearchHistory", 'false');
        const outcome = await useCheckOutcome('zeel');
        expect(outcome).toBe('valid');
    });

});