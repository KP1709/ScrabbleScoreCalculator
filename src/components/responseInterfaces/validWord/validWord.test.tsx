import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ValidWord from './validWord';

describe('ValidWord', () => {
    test('renders the tiles, initial word score, and score controls', () => {
        const markup = renderToStaticMarkup(<ValidWord wordToCheck="react" />);

        expect(markup).toContain('data-test="valid-word-screen"');
        expect((markup.match(/data-test="word-tile"/g) ?? []).length).toBe(5);
        expect(markup).toContain('data-test="list-tile-R"');
        expect(markup).toContain('data-test="list-tile-C"');
        expect(markup).toContain('data-test="total-word-score">Word total: 7 points</span>');
        expect(markup).toContain('data-test="double-total-score-btn"');
        expect(markup).toContain('data-test="triple-total-score-btn"');
        expect(markup).toContain('data-test="reset-btn"');
        expect(markup).not.toContain('data-test="bonus-btn"');
    });

    test('shows the seven-tile bonus control for a seven-letter word', () => {
        const markup = renderToStaticMarkup(<ValidWord wordToCheck="reactor" />);

        expect((markup.match(/data-test="word-tile"/g) ?? []).length).toBe(7);
        expect(markup).toContain('data-test="total-word-score">Word total: 9 points</span>');
        expect(markup).toContain('data-test="bonus-btn"');
        expect(markup).toContain('Add seven tile bonus');
    });
});