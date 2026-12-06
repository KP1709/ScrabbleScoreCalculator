import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import OutcomeView from './outcomeView';
import type { Outcome } from '../../hooks/useCheckOutcome';

const renderOutcome = (outcome: Outcome, wordToCheck = 'react') =>
    renderToStaticMarkup(<OutcomeView outcome={outcome} wordToCheck={wordToCheck} />);

describe('OutcomeView', () => {
    test('renders the start screen', () => {
        const markup = renderOutcome('start');

        expect(markup).toContain('data-test="start-screen-screen"');
        expect(markup).toContain('Enter a word to calculate score');
    });

    test('renders the analysing message', () => {
        expect(renderOutcome('analysing')).toContain('Analysing...');
    });

    test('renders an invalid-entry message for invalid characters', () => {
        const markup = renderOutcome('invalid');

        expect(markup).toContain('data-test="invalid-entry-screen"');
    });

    test('renders the too-long message for an overlong word', () => {
        const markup = renderOutcome('invalid-tooLong');

        expect(markup).toContain('data-test="invalid-entry-screen"');
    });

    test('renders the unknown-word screen', () => {
        const markup = renderOutcome('unknown');

        expect(markup).toContain('data-test="unknown-word-screen"');
    });

    test('renders the tile-limit screen', () => {
        const markup = renderOutcome('invalid-cannotMake');

        expect(markup).toContain('data-test="max-tile-limit-exceeded-screen"');
    });

    test('renders the error screen with a search link for the word', () => {
        const markup = renderOutcome('error', 'react');

        expect(markup).toContain('data-test="error-screen"');
    });

    test('renders the valid-word screen with a lowercase word and score', () => {
        const markup = renderOutcome('valid', 'REACT');

        expect(markup).toContain('data-test="valid-word-screen"');
        expect(markup).toContain('data-test="list-tile-R"');
        expect(markup).toContain('data-test="total-word-score">Word total: 7 points</span>');
    });
});