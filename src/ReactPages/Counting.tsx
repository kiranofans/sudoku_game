import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import OutlinedCard, { Breadcrumb } from '@/components/SmallUiWidgets';
import "../styles.css";

export default function Counting() {
    return (
        <ThemeProvider>
            <Layout>

                <main
                    className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}

                >
                    <div className="mb-6 w-full text-left">
                        <Breadcrumb
                            items={[
                                { label: 'Home', href: '/' },
                                { label: 'Sudoku Tips', href: '/sudokuTips#beginner' },
                                { label: 'Counting' },
                            ]}
                        />
                    </div>

                    <div className="text-center">
                        <p className="m-0 mb-[10px] text-[11px] font-semibold">
                            Beginner technique
                        </p>
                        <h1 className="m-0 text-3xl font-bold leading-[1.2] dark:text-white">
                            Counting
                        </h1>
                        <p className="mx-auto mt-2.5 max-w-[650px] leading-[1.6] text-ink-muted">
                            Check a row, column, or 3×3 box for the digits from 1 to 9 that are still missing.
                            When one cell is empty, the only missing digit must go there—a move often called a full house.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <OutlinedCard
                            icon="01"
                            title="What is counting?"
                            bgColor="bg-orange-50"
                        >
                            Counting is checking a single row, column, or 3×3 box to see which
                            digits from 1 to 9 have not been placed in that unit yet.
                            <p>
                                If the unit has one empty cell, exactly one digit is missing, so
                                that digit is forced. If several cells are empty, counting shows
                                which digits remain but does not, by itself, tell you where each
                                one belongs.
                            </p>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="02"
                            title="How to apply the technique"
                            bgColor="bg-orange-50"
                        >
                            Check a nearly completed unit before searching for more complex patterns.
                            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                                <li>Choose a row, column, or 3×3 box with only a few empty cells.</li>
                                <li>
                                    Review its filled cells and note which digits from 1 to 9 are
                                    already present.
                                </li>
                                <li>
                                    Count the empty cells and the missing digits. If there is one
                                    of each, place the missing digit in the empty cell.
                                </li>
                                <li>
                                    Check that the placement does not duplicate a digit in the
                                    cell's row, column, or box, then count those units again.
                                </li>
                            </ol>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="03"
                            title="Worked example"
                            bgColor="bg-orange-50"
                        >
                            Suppose a row contains 1, 2, 3, 4, 5, 6, 7, and 8, with one cell
                            still empty. The only digit missing from the row is 9, so the empty
                            cell must contain 9.
                            <p>
                                Before entering it, check that 9 is not already in the cell's
                                column or 3×3 box. Then update the affected units: the new 9 may
                                leave another row, column, or box with just one empty cell.
                            </p>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="04"
                            title="Common mistakes to avoid"
                            bgColor="bg-orange-50"
                        >
                            Keep these points in mind while counting:
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
                                <li>
                                    Do not guess a cell's value just because you know which
                                    digits are missing from a unit with multiple empty cells.
                                </li>
                                <li>
                                    Make sure you have checked all filled cells in the row,
                                    column, or box; overlooking one can make you count the wrong
                                    missing digit.
                                </li>
                                <li>
                                    After placing a digit, recheck its row, column, and box for
                                    duplicates and newly completed units.
                                </li>
                            </ul>
                        </OutlinedCard>
                    </div>
                </main>
            </Layout>
        </ThemeProvider>
    );
}