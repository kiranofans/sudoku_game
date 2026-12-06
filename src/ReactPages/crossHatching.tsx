import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import OutlinedCard, { Breadcrumb } from '@/components/SmallUiWidgets';

export default function CrossHatching() {
    return (
        <ThemeProvider>
            <Layout>

                <main
                    className="sudoku-app" style={{ width: '100%', padding: '6rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}

                >
                    <div className="mb-6 w-full text-left">
                        <Breadcrumb
                            items={[
                                { label: 'Home', href: '/' },
                                { label: 'Sudoku Tips', href: '/sudokuTips#beginner' },
                                { label: 'Cross-hatching' },
                            ]}
                        />
                    </div>

                    <header className="mb-12 text-center">
                        <p className="m-0 mb-[10px] text-[11px] font-semibold">
                            Beginner technique
                        </p>
                        <h1 className="mt-6 mb-6 text-3xl font-bold leading-[1.2] dark:text-white">
                            Cross-hatching
                        </h1>
                        <p className="mx-auto max-w-[650px] leading-[1.6] text-ink-muted">
                            Use the rows and columns crossing a 3×3 box to eliminate impossible
                            positions and find where a missing digit must go.
                        </p>
                    </header>

                    <div className="space-y-4">
                        <OutlinedCard
                            icon="01"
                            title="What is cross-hatching?"
                            bgColor="bg-orange-50"
                        >
                            Cross-hatching is a focused scanning method: choose one digit, then
                            check how its placements in neighboring rows, columns, and boxes
                            restrict the cells in a target 3×3 box.
                            <p>
                                Instead of testing every empty cell, use the grid's existing
                                numbers to cross out cells that cannot hold the digit. If only one
                                cell remains, that placement is forced.
                            </p>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="02"
                            title="How to apply the technique"
                            bgColor="bg-orange-50"
                        >
                            Work with one missing digit in one box at a time.
                            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                                <li>Choose a 3×3 box and a digit that is missing from it.</li>
                                <li>
                                    Scan the rows and columns that pass through the box. Existing
                                    copies of the digit rule out cells in those same lines.
                                </li>
                                <li>
                                    Cross out every ruled-out cell in the box. If just one cell
                                    remains, enter the digit there.
                                </li>
                                <li>
                                    Update the affected row, column, and box, then scan again for
                                    the next useful placement.
                                </li>
                            </ol>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="03"
                            title="Worked example"
                            bgColor="bg-orange-50"
                        >
                            Suppose you are looking for a 5 in the center box. A 5 already
                            placed in a neighboring box blocks the cells that share its row,
                            and another 5 blocks cells in its column. After checking all three
                            rows and columns crossing the center box, only one square is left
                            available for 5. Place it there, then update its row, column, and
                            box.
                            <p>
                                The exact square depends on the puzzle; the key is that every
                                elimination comes from a 5 already present in the same row or
                                column.
                            </p>
                        </OutlinedCard>

                        <OutlinedCard
                            icon="04"
                            title="Common mistakes to avoid"
                            bgColor="bg-orange-50"
                        >
                            Check these points before confirming a placement:
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
                                <li>
                                    Do not place a digit when more than one candidate square
                                    remains in the box.
                                </li>
                                <li>
                                    Check both rows and columns crossing the box; using only one
                                    direction can miss valid eliminations.
                                </li>
                                <li>
                                    After placing a digit, re-scan affected units because the
                                    new number may create another single.
                                </li>
                            </ul>
                        </OutlinedCard>
                    </div>
                </main>
            </Layout>
        </ThemeProvider>
    );
}