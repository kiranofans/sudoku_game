import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DailyPuzzleWidget } from './SmallUiWidgets';
import { getLocalDateKey } from '@/lib/persistenceStorage';

describe('DailyPuzzleWidget', () => {
    it('shows seven dates and marks completion only for the active Sudoku variant', () => {
        const todayKey = getLocalDateKey(new Date());
        const { rerender } = render(
            <DailyPuzzleWidget
                variant="x-sudoku"
                completedPuzzles={[{ date: todayKey, variant: 'classic' }]}
            />
        );
        const calendar = screen.getByRole('region', { name: 'Daily puzzle selector' });
        const getDateButtons = () => within(calendar)
            .getAllByRole('button')
            .filter((button) => button.hasAttribute('aria-pressed'));
        const getTodayButton = () => getDateButtons()
            .find((button) => button.getAttribute('aria-current') === 'date');

        expect(getDateButtons()).toHaveLength(7);
        expect(getTodayButton()?.getAttribute('aria-label')).not.toContain('completed');
        expect(getTodayButton()?.style.backgroundColor).toBe('var(--num-pad-bg)');
        expect(getTodayButton()?.querySelector('span')?.classList.contains('text-white')).toBe(true);

        rerender(
            <DailyPuzzleWidget
                variant="x-sudoku"
                completedPuzzles={[{ date: todayKey, variant: 'x-sudoku' }]}
            />
        );

        expect(getTodayButton()?.getAttribute('aria-label')).toContain('completed');
        expect(getTodayButton()?.textContent).toContain('Today');

        rerender(
            <DailyPuzzleWidget
                variant="classic"
                completedPuzzles={[{ date: todayKey, variant: 'x-sudoku' }]}
            />
        );

        expect(getTodayButton()?.getAttribute('aria-label')).not.toContain('completed');

        rerender(
            <DailyPuzzleWidget
                variant="classic"
                completedPuzzles={[{ date: todayKey, variant: 'classic' }]}
            />
        );

        expect(getTodayButton()?.getAttribute('aria-label')).toContain('completed');
    });

    it('reports selected dates through its reusable props', () => {
        const onDateSelect = vi.fn();
        render(<DailyPuzzleWidget onDateSelect={onDateSelect} />);

        const calendar = screen.getByRole('region', { name: 'Daily puzzle selector' });
        const dateButton = within(calendar)
            .getAllByRole('button')
            .find((button) => button.hasAttribute('aria-pressed')
                && button.getAttribute('aria-current') !== 'date');

        if (!dateButton) throw new Error('No date button rendered');
        fireEvent.click(dateButton);

        expect(dateButton.querySelector('span')?.classList.contains('text-white')).toBe(true);
        expect(onDateSelect).toHaveBeenCalledTimes(1);
        expect(onDateSelect.mock.calls[0]?.[0]).toBeInstanceOf(Date);
    });
});
