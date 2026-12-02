import type { SudokuVariant } from '@/hooks/useCompletedDomains';

const STORAGE_KEY = 'sudoku_app_persistence_state';
const COMPLETED_DAILY_PUZZLES_KEY = 'sudoku_completed_daily_puzzles';
const RESET_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export interface CompletedDailyPuzzle {
    date: string;
    variant: SudokuVariant;
}

export interface GameHistoryEntry {
    score: number;
    time: string;
    mistakes: number;
    hintsUsed: number;
    difficulty: string;
    timestamp: number;
}

interface PersistenceState {
    hints: number;
    score: number | null;
    lastResetTimestamp: number;
    history: GameHistoryEntry[];
}

const DEFAULT_STATE: PersistenceState = {
    hints: 3,
    score: null,
    lastResetTimestamp: Date.now(),
    history: []
};

export const getLocalDateKey = (date: Date): string => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

const isCompletedDailyPuzzle = (value: unknown): value is CompletedDailyPuzzle => {
    if (typeof value !== 'object' || value === null) return false;

    const puzzle = value as Record<string, unknown>;
    return typeof puzzle.date === 'string'
        && (puzzle.variant === 'classic' || puzzle.variant === 'x-sudoku');
};

export const loadCompletedDailyPuzzles = (): CompletedDailyPuzzle[] => {
    if (typeof window === 'undefined') return [];

    try {
        const stored = window.localStorage.getItem(COMPLETED_DAILY_PUZZLES_KEY);
        if (!stored) return [];

        const parsed: unknown = JSON.parse(stored);
        if (!Array.isArray(parsed)) {
            throw new Error('Stored completed daily puzzles must be an array.');
        }

        return parsed.filter(isCompletedDailyPuzzle);
    } catch (error) {
        console.error('Failed to load completed daily puzzles:', error);
        return [];
    }
};

export const saveCompletedDailyPuzzle = (date: string, variant: SudokuVariant): void => {
    if (typeof window === 'undefined') return;

    try {
        const completedPuzzles = loadCompletedDailyPuzzles();
        if (completedPuzzles.some((puzzle) => puzzle.date === date && puzzle.variant === variant)) {
            return;
        }

        window.localStorage.setItem(
            COMPLETED_DAILY_PUZZLES_KEY,
            JSON.stringify([...completedPuzzles, { date, variant }])
        );
    } catch (error) {
        console.error('Failed to save completed daily puzzle:', error);
    }
};

const getPersistedState = (): PersistenceState => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return resetPersistence();
        }

        const state: PersistenceState = JSON.parse(stored);
        const now = Date.now();

        if (now - state.lastResetTimestamp > RESET_DURATION) {
            return resetPersistence();
        }

        return state;
    } catch (error) {
        console.error('Failed to load persistence state:', error);
        return DEFAULT_STATE;
    }
};

const savePersistedState = (state: PersistenceState) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.error('Failed to save persistence state:', error);
    }
};

const resetPersistence = (): PersistenceState => {
    const newState: PersistenceState = {
        ...DEFAULT_STATE,
        lastResetTimestamp: Date.now()
    };
    savePersistedState(newState);
    return newState;
};

export const loadPersistedHints = (): number => {
    return getPersistedState().hints;
};

export const loadPersistedScore = (): number | null => {
    return getPersistedState().score;
};

export const savePersistedHints = (hints: number) => {
    const state = getPersistedState();
    savePersistedState({ ...state, hints });
};

export const savePersistedScore = (score: number | null) => {
    const state = getPersistedState();
    savePersistedState({ ...state, score });
};

export const loadGameHistory = (): GameHistoryEntry[] => {
    return getPersistedState().history;
};

export const saveGameToHistory = (entry: GameHistoryEntry) => {
    const state = getPersistedState();
    const updatedHistory = [entry, ...state.history];
    savePersistedState({ ...state, history: updatedHistory });
};
