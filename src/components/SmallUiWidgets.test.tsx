import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DailyPuzzleWidget, TipLinkCard } from './SmallUiWidgets';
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

    it('marks completed past dates but never marks future dates completed', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 2, 12));

        try {
            render(
                <DailyPuzzleWidget
                    completedPuzzles={[
                        { date: '2026-11-30', variant: 'classic', difficulty: 'very-easy' },
                        { date: '2026-12-03', variant: 'classic' },
                    ]}
                />
            );

            const calendar = screen.getByRole('region', { name: 'Daily puzzle selector' });
            const pastDateButton = within(calendar).getByRole('button', {
                name: /MON November 30, 2026, completed/,
            });
            const futureDateButton = within(calendar).getByRole('button', {
                name: /THU December 3, 2026/,
            });

            expect(pastDateButton.querySelector('svg')).not.toBeNull();
            expect(pastDateButton).not.toBeDisabled();
            expect(pastDateButton.textContent).toContain('Very Easy');
            expect(pastDateButton.getAttribute('aria-label')).toContain('Very Easy difficulty');
            expect(futureDateButton.getAttribute('aria-label')).not.toContain('completed');
            expect(futureDateButton.querySelector('svg')).toBeNull();
            expect(futureDateButton).toBeDisabled();
        } finally {
            vi.useRealTimers();
        }
    });
});

describe('TipLinkCard', () => {
    it('renders a clickable technique card with its image and destination', () => {
        render(
            <TipLinkCard
                label="Beginner technique"
                title="Cross-hatching"
                description="Scan across the 3×3 boxes."
                href="/crossHatching/"
                imageSrc="/images/svg/beginner-tips.svg"
                imageAlt="Sudoku grid with a row and column highlighted for cross-hatching"
            />
        );

        const link = screen.getByRole('link', { name: /Beginner technique: Cross-hatching/ });
        expect(link).toHaveAttribute('href', '/crossHatching');
        expect(within(link).getByRole('img', { name: 'Sudoku grid with a row and column highlighted for cross-hatching' }))
            .toHaveAttribute('src', '/images/svg/beginner-tips.svg');
    });

    it('renders a text icon when no image is provided', () => {
        render(
            <TipLinkCard
                label="Beginner technique"
                title="Counting"
                description="Count candidates to narrow down placements."
                href="/counting/"
                iconText="#"
            />
        );

        const link = screen.getByRole('link', { name: /Beginner technique: Counting/ });
        expect(link).toHaveAttribute('href', '/counting');
        expect(within(link).getByText('#')).toHaveAttribute('aria-hidden', 'true');
        expect(within(link).queryByRole('img')).not.toBeInTheDocument();
    });
});
