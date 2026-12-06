import { LetterProperties } from "../reusableTypes/LetterProperties";
import { letters } from "../data/letterLookup";

const getLetterScore = (enteredLetter: string): number => {
    const usedLetter = enteredLetter.toUpperCase();
    const tileScore: number = letters.filter(item => item.letter === usedLetter)[0].score;
    return tileScore;
};

export const lookupLettersFromWord = (wordToCheck: string) => {
    const wordLetterProperties = <LetterProperties[]>[];
    const splitWordArray = wordToCheck.split("");

    splitWordArray.forEach((item, index) => {
        const newLetter: LetterProperties = {
            id: String(index),
            letter: item.toUpperCase(),
            originalScore: getLetterScore(item), // Required to use for triple + doubling
            score: getLetterScore(item),
            action: 'restore',
            colour: 'restore-tile-colour'
        };
        wordLetterProperties.push(...[newLetter]);
    });

    return wordLetterProperties;
}

