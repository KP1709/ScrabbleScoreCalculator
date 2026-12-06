import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import Tile from './tile';

describe('Tile', () => {
    test('renders the letter, accessible label, and both scores', () => {
        const markup = renderToStaticMarkup(
            <Tile
                id="0"
                letter="A"
                score={1}
                originalScore={1}
                action="restore"
                colour="restore-tile-colour"
                onClick={() => { }}
            />
        );

        expect(markup).toContain('data-test="list-tile-A"');
        expect(markup).toContain('aria-label="A tile, regular score, 1 points. Activate to cycle tile value."');
        expect(markup).toContain('>A</button>');
        expect(markup).toContain('>1</span>');
    });

    test('renders the updated score and action label for a modified tile', () => {
        const markup = renderToStaticMarkup(
            <Tile
                id="1"
                letter="C"
                score={9}
                originalScore={3}
                action="triple"
                colour="triple-tile-colour"
                onClick={() => { }}
            />
        );

        expect(markup).toContain('aria-label="C tile, triple word score, 9 points. Activate to cycle tile value."');
        expect(markup).toContain('>3</span>');
        expect(markup).toContain('>9</span>');
    });

    test('does not render the original score for a blank tile', () => {
        const markup = renderToStaticMarkup(
            <Tile
                id="2"
                letter="E"
                score={0}
                originalScore={1}
                action="blank"
                colour="blank-tile-colour"
                onClick={() => { }}
            />
        );

        expect(markup).toContain('aria-label="E tile, blank tile, 0 points. Activate to cycle tile value."');
        expect(markup).toContain('>0</span>');
        expect(markup).not.toContain('>1</span>');
    });
});