import { beforeEach, describe, expect, it } from 'vitest';
import {
    loadCompletedDailyPuzzles,
    saveCompletedDailyPuzzle,
} from './persistenceStorage';

describe('completed daily puzzles', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('stores completions independently for each Sudoku variant and avoids duplicates', () => {
        saveCompletedDailyPuzzle('2026-12-01', 'classic');
        saveCompletedDailyPuzzle('2026-12-01', 'classic');
        saveCompletedDailyPuzzle('2026-12-01', 'x-sudoku');
        saveCompletedDailyPuzzle('2026-12-02', 'x-sudoku');

        expect(loadCompletedDailyPuzzles()).toEqual([
            { date: '2026-12-01', variant: 'classic' },
            { date: '2026-12-01', variant: 'x-sudoku' },
            { date: '2026-12-02', variant: 'x-sudoku' },
        ]);
    });
});
