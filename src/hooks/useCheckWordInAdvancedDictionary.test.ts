import { afterEach, describe, expect, test, vi } from 'vitest';
import { checkWordExists } from './useCheckWordInAdvancedDictionary';

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe('checkWordExists', () => {
    test('returns true when the page has an English section', async () => {
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                parse: {
                    sections: [{ line: 'English' }],
                },
            }),
        });
        vi.stubGlobal('fetch', fetchMock);

        const result = await checkWordExists('ice cream');

        expect(result).toBe(true);
        expect(fetchMock).toHaveBeenCalledWith(
            'https://en.wiktionary.org/w/api.php?action=parse&page=ice%20cream&prop=sections&format=json&origin=*',
        );
    });

    test('returns false when the page has no English section', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => ({
                    parse: {
                        sections: [{ line: 'French' }],
                    },
                }),
            }),
        );

        await expect(checkWordExists('bonjour')).resolves.toBe(false);
    });

    test('returns false when Wiktionary reports an error or an unsuccessful response', async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({ error: { code: 'missingtitle', info: 'Page not found' } }),
            })
            .mockResolvedValueOnce({ ok: false });
        vi.stubGlobal('fetch', fetchMock);

        await expect(checkWordExists('notaword')).resolves.toBe(false);
        await expect(checkWordExists('anotherword')).resolves.toBe(false);
    });

    test('returns false and logs an error when the request fails', async () => {
        const error = new Error('Network unavailable');
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(error));

        await expect(checkWordExists('hello')).resolves.toBe(false);
        expect(consoleError).toHaveBeenCalledWith('Wiktionary lookup failed:', error);
    });
});
