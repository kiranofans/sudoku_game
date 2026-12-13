import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import "../styles.css";

export default function XWing() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'X-Wing'}
                        badgeTitle={'Intermediate Technique'}
                        badgeIcon={'✈️'}
                        hero={{
                            diagram: (
                                <DigitMap
                                    idPrefix="x-wing-rows-map"
                                    digit={7}
                                    title="A row-based X-Wing for the digit 7"
                                    desc="A Sudoku grid showing only the cells where 7 is a candidate. In the second and sixth rows, the 7 fits only in the third and seventh columns, forming a rectangle. The 7 is struck out of the other cells in those two columns."
                                    bands={[
                                        { axis: 'row', index: 2 },
                                        { axis: 'row', index: 6 },
                                    ]}
                                    connect
                                    focus={[[2, 3], [2, 7], [6, 3], [6, 7]]}
                                    eliminated={[[4, 3], [8, 3], [1, 7], [9, 7]]}
                                    others={[[1, 5], [3, 1], [4, 9], [7, 4], [8, 6]]}
                                />
                            ),
                            caption: "In the two shaded rows, the 7 fits only in the same two columns. The four highlighted cells form a rectangle, and the 7 is struck out of the rest of those columns."
                        }}
                        intro={"An X-Wing is a rectangle of four candidates for one digit. When the digit fits in only two cells in each of two rows, and those cells line up in the same two columns, you can remove the digit from every other cell in those columns."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips/#intermediate' },
                            { label: 'X-Wing' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Is an X-Wing in Sudoku?',
                                paragraphs: [
                                    "An X-Wing is a pattern that involves one digit and four cells at the corners of a rectangle. In two rows, the digit has exactly two candidate cells each, and both rows have those candidates in the same two columns.",
                                    "The logic comes down to a forced choice. Each of the two rows must contain the digit once. If the first row puts it in the left column, the second row cannot use that column, so it must use the right column. If the first row puts it in the right column, the second row must use the left one. Either way, the digit ends up in both columns, supplied by those two rows. That means no other cell in those two columns can hold the digit, and you can remove it from them.",
                                    "X-Wing works in two orientations:",
                                ],
                                list: [
                                    "Row-based X-Wing: two rows with the digit in the same two columns. Remove the digit from the other cells of those two columns.",
                                    "Column-based X-Wing: two columns with the digit in the same two rows. Remove the digit from the other cells of those two rows.",
                                    "Bigger versions of the same idea are called Swordfish (three rows and three columns) and Jellyfish (four).",
                                ],
                            },
                            howToApply: {
                                title: 'How to Find an X-Wing',
                                description: "X-Wing needs complete pencil marks, and you check one digit at a time. It is easier to spot when you look at where the digit’s candidates sit, not at the other numbers.",
                                steps: [
                                    "Pick a digit and mark every cell where it is still a candidate. Update the marks after each placement.",
                                    "Scan the rows for ones where the digit has exactly two candidates. A row with three or more candidates can’t be part of an X-Wing.",
                                    "Look for two of those rows whose two candidates sit in the same two columns. The four cells form a rectangle.",
                                    "Check that the digit has no other candidates in those two rows. Each row must have exactly two.",
                                    "Remove the digit from every other cell in those two columns. The four corner cells keep their candidates.",
                                    "Repeat the search with columns. Two columns with exactly two candidates each in the same two rows let you remove the digit from the other cells in those rows.",
                                    "Look for new results. The eliminations often leave a single you can place.",
                                ]
                            },
                            workedExample: {
                                title: 'Worked Examples',
                                paragraphs: [
                                    "Example 1: a row-based X-Wing (the diagram at the top of this page). Each number marks a cell where the 7 is still a candidate. In the second row, the 7 fits only in the third and seventh cells. In the sixth row, it fits only in the same two columns. Those two rows must place their 7s in columns 3 and 7, so no other cell in those columns can hold a 7. Strike the 7 from the fourth and eighth cells of column 3, and from the first and ninth cells of column 7.",
                                    "Example 2: a column-based X-Wing (the diagram below). Now the digit is 3. In the second column, the 3 fits only in the third and seventh rows. In the eighth column, it fits only in the same two rows. Those two columns must place their 3s in rows 3 and 7, so strike the 3 from the fifth and ninth cells of row 3, and from the first and sixth cells of row 7.",
                                ],
                                diagram: (
                                    <DigitMap
                                        idPrefix="x-wing-columns-map"
                                        digit={3}
                                        title="A column-based X-Wing for the digit 3"
                                        desc="A Sudoku grid showing only the cells where 3 is a candidate. In the second and eighth columns, the 3 fits only in the third and seventh rows, forming a rectangle. The 3 is struck out of the other cells in those two rows."
                                        bands={[
                                            { axis: 'col', index: 2 },
                                            { axis: 'col', index: 8 },
                                        ]}
                                        connect
                                        focus={[[3, 2], [7, 2], [3, 8], [7, 8]]}
                                        eliminated={[[3, 5], [3, 9], [7, 1], [7, 6]]}
                                        others={[[1, 4], [2, 6], [5, 3], [6, 9], [9, 5]]}
                                    />
                                ),
                                diagramCaption: "In the two shaded columns, the 3 fits only in the same two rows. The 3 is struck out of the rest of those rows.",
                                note: "An X-Wing is a rectangle of four candidates in which each of the two base lines has exactly two. If either line has a third candidate for the digit, the pattern does not work.",
                                noteIcon: "✈️"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind when you look for an X-Wing:",
                                items: [
                                    "Accepting a row with three candidates. Each base row (or column) must have exactly two candidates for the digit, or the forced choice breaks down.",
                                    "Removing the digit from the rectangle itself. The four corners keep their candidates, and only other cells in the two columns (or rows) lose them.",
                                    "Removing along the wrong lines. With a row-based X-Wing, you clear the columns. With a column-based one, you clear the rows.",
                                    "Expecting the corners to share a box. The four cells can be anywhere, as long as the candidates line up in the same two columns (or rows).",
                                    "Working from stale pencil marks. A candidate you forgot to remove can create a false X-Wing or hide a real one, so update the marks first.",
                                    "Expecting a placement. An X-Wing only removes candidates, so look for the singles it creates.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}
export type MapCell = [row: number, col: number]; // 1-based

const CELL = 40;

interface DigitMapProps {
    digit: number; // the digit whose candidates are drawn
    focus: MapCell[]; // the pointing/claiming cells (highlighted)
    others?: MapCell[]; // other candidates, drawn faded for context
    eliminated?: MapCell[]; // candidates removed by the pattern (struck out)
    box?: number; // 0–8, left to right, top to bottom: outlined 3×3 box
    line?: { axis: 'row' | 'col'; index: number }; // tinted row or column (1-based)
    bands?: Array<{ axis: 'row' | 'col'; index: number }>; // extra tinted rows/columns (e.g. both base lines of an X-Wing)
    connect?: boolean; // draw a dashed rectangle through the focus cells
    idPrefix: string; // must be unique on the page
    title: string;
    desc: string;
}

/** A 9×9 grid that shows only the cells where one digit is still a candidate. */
export function DigitMap({ digit, focus, others = [], eliminated = [], box, line, bands = [], connect = false, idPrefix, title, desc }: DigitMapProps) {
    const lines = Array.from({ length: 10 }, (_, i) => i);
    const cx = (c: number) => (c - 1) * CELL + CELL / 2;
    const cy = (r: number) => (r - 1) * CELL + CELL / 2 + 1;
    const allBands = [...(line ? [line] : []), ...bands];
    const rows = focus.map(([r]) => r);
    const cols = focus.map(([, c]) => c);

    return (
        <svg
            viewBox="-2 -2 364 364"
            className="mx-auto h-auto w-full max-w-[420px] text-gray-700 dark:text-gray-200"
            role="img"
            aria-labelledby={`${idPrefix}-title ${idPrefix}-desc`}
        >
            <title id={`${idPrefix}-title`}>{title}</title>
            <desc id={`${idPrefix}-desc`}>{desc}</desc>

            {allBands.map((b) => (
                <rect
                    key={`band-${b.axis}-${b.index}`}
                    x={b.axis === 'col' ? (b.index - 1) * CELL : 0}
                    y={b.axis === 'row' ? (b.index - 1) * CELL : 0}
                    width={b.axis === 'col' ? CELL : 360}
                    height={b.axis === 'row' ? CELL : 360}
                    className="fill-sky-100 dark:fill-sky-900/40"
                />
            ))}

            {focus.map(([r, c]) => (
                <rect
                    key={`focus-${r}-${c}`}
                    x={(c - 1) * CELL}
                    y={(r - 1) * CELL}
                    width={CELL}
                    height={CELL}
                    className="fill-amber-100 dark:fill-amber-900/60"
                />
            ))}

            {lines.map((i) => (
                <g key={`line-${i}`}>
                    <line x1={i * CELL} y1="0" x2={i * CELL} y2="360" stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                    <line x1="0" y1={i * CELL} x2="360" y2={i * CELL} stroke="currentColor" strokeWidth={i % 3 === 0 ? 3 : 1} />
                </g>
            ))}

            {box !== undefined && (
                <rect
                    x={(box % 3) * 3 * CELL}
                    y={Math.floor(box / 3) * 3 * CELL}
                    width={3 * CELL}
                    height={3 * CELL}
                    fill="none"
                    strokeWidth="4"
                    className="stroke-amber-500"
                />
            )}

            {connect && focus.length > 1 && (
                <rect
                    x={cx(Math.min(...cols))}
                    y={cy(Math.min(...rows))}
                    width={cx(Math.max(...cols)) - cx(Math.min(...cols))}
                    height={cy(Math.max(...rows)) - cy(Math.min(...rows))}
                    fill="none"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    className="stroke-sky-700 dark:stroke-sky-300"
                />
            )}

            {others.map(([r, c]) => (
                <text
                    key={`other-${r}-${c}`}
                    x={cx(c)}
                    y={cy(r)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-current text-base opacity-50"
                >
                    {digit}
                </text>
            ))}

            {eliminated.map(([r, c]) => (
                <g key={`out-${r}-${c}`}>
                    <text
                        x={cx(c)}
                        y={cy(r)}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-rose-600 text-base font-semibold dark:fill-rose-400"
                    >
                        {digit}
                    </text>
                    <line
                        x1={cx(c) - 10}
                        y1={cy(r)}
                        x2={cx(c) + 10}
                        y2={cy(r)}
                        strokeWidth="2"
                        className="stroke-rose-600 dark:stroke-rose-400"
                    />
                </g>
            ))}

            {focus.map(([r, c]) => (
                <text
                    key={`focus-digit-${r}-${c}`}
                    x={cx(c)}
                    y={cy(r)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-sky-700 text-xl font-bold dark:fill-sky-300"
                >
                    {digit}
                </text>
            ))}
        </svg>
    );
}