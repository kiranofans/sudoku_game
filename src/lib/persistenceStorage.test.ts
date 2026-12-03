import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    loadCompletedDailyPuzzles,
    loadPersistedHints,
    loadPersistedScore,
    saveCompletedDailyPuzzle,
} from './persistenceStorage';

describe('completed daily puzzles', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('persisted game state', () => {
        it('uses defaults during server rendering without accessing localStorage', () => {
            vi.stubGlobal('window', undefined);

            try {
                expect(loadPersistedHints()).toBe(3);
                expect(loadPersistedScore()).toBeNull();
            } finally {
                vi.unstubAllGlobals();
            }
        });
    });

    it('stores completions independently for each Sudoku variant and avoids duplicates', () => {
        saveCompletedDailyPuzzle('2026-12-01', 'classic');
        saveCompletedDailyPuzzle('2026-12-01', 'classic', 'hard');
        saveCompletedDailyPuzzle('2026-12-01', 'classic', 'easy');
        saveCompletedDailyPuzzle('2026-12-01', 'x-sudoku');
        saveCompletedDailyPuzzle('2026-12-02', 'x-sudoku', 'expert');
        saveCompletedDailyPuzzle('2026-12-03', 'classic', 'very-easy');

        expect(loadCompletedDailyPuzzles()).toEqual([
            { date: '2026-12-01', variant: 'classic', difficulty: 'hard' },
            { date: '2026-12-01', variant: 'x-sudoku' },
            { date: '2026-12-02', variant: 'x-sudoku', difficulty: 'expert' },
            { date: '2026-12-03', variant: 'classic', difficulty: 'very-easy' },
        ]);
    });

    it('continues loading older completion records without a difficulty', () => {
        localStorage.setItem(
            'sudoku_completed_daily_puzzles',
            JSON.stringify([{ date: '2026-11-30', variant: 'classic' }])
        );

        expect(loadCompletedDailyPuzzles()).toEqual([
            { date: '2026-11-30', variant: 'classic' },
        ]);
    });

    it('keeps completion records after the daily score reset period', () => {
        vi.useFakeTimers();

        try {
            vi.setSystemTime(new Date(2026, 11, 2, 12));
            saveCompletedDailyPuzzle('2026-12-02', 'classic', 'medium');
            vi.setSystemTime(new Date(2026, 11, 5, 12));

            expect(loadCompletedDailyPuzzles()).toEqual([
                { date: '2026-12-02', variant: 'classic', difficulty: 'medium' },
            ]);
        } finally {
            vi.useRealTimers();
        }
    });
});
