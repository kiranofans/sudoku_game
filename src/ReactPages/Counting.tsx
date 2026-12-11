import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import "../styles.css";

export default function Counting() {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <TechniquePage
                        title={'Counting / Full House'}
                        badgeTitle={'Beginner Technique'}
                        hero={{
                            diagram: (
                                <svg
                                    viewBox="0 0 720 84"
                                    className="h-auto w-full text-gray-700 dark:text-gray-200"
                                    role="img"
                                    aria-labelledby="counting-row-title counting-row-description"
                                >
                                    <title id="counting-row-title">
                                        Counting the missing digit in a Sudoku row
                                    </title>

                                    <desc id="counting-row-description">
                                        A row contains digits 1 through 8 and one highlighted empty cell.
                                        The missing digit is 9.
                                    </desc>

                                    <rect
                                        x="640"
                                        y="0"
                                        width="80"
                                        height="84"
                                        className="fill-amber-100 dark:fill-amber-900/60"
                                    />

                                    {Array.from({ length: 8 }, (_, index) => (
                                        <text
                                            key={index}
                                            x={index * 80 + 40}
                                            y="54"
                                            textAnchor="middle"
                                            className="fill-current text-2xl font-semibold"
                                        >
                                            {index + 1}
                                        </text>
                                    ))}

                                    {Array.from({ length: 10 }, (_, index) => (
                                        <line
                                            key={`vertical-${index}`}
                                            x1={index * 80}
                                            y1="0"
                                            x2={index * 80}
                                            y2="84"
                                            stroke="currentColor"
                                            strokeWidth={index % 3 === 0 ? 3 : 1}
                                        />
                                    ))}

                                    <line
                                        x1="0"
                                        y1="0"
                                        x2="720"
                                        y2="0"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    />

                                    <line
                                        x1="0"
                                        y1="84"
                                        x2="720"
                                        y2="84"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    />
                                </svg>
                            ),
                            caption: "Digits 1–8 are present; the highlighted cell must be 9."
                        }}
                        intro={"Check a row, column, or 3×3 box for the digits from 1 to 9 that are still missing. When one cell is empty, the only missing digit must go there—a move often called a full house."}
                        breadcrumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Sudoku Tips', href: '/sudokuTips#beginner' },
                            { label: 'Counting' },
                        ]}
                        sections={{
                            whatIs: {
                                title: 'What Is Counting technique in Sudoku?',
                                paragraphs: [
                                    "Counting is checking a single row, column, or 3×3 box to see which digits from 1 to 9 have not been placed in that unit yet." +
                                    "If the unit has one empty cell, exactly one digit is missing, so that digit is forced. If several cells are empty, counting shows which digits remain but does not, by itself, tell you where each one belongs.",
                                ]
                            },
                            howToApply: {
                                title: 'How to Apply It?',
                                description: "Check a nearly completed unit before searching for more complex patterns.",
                                steps: [
                                    "Choose a row, column, or 3×3 box with only a few empty cells.",
                                    "Review its filled cells and note which digits from 1 to 9 are already present.",
                                    "Count the empty cells and the missing digits. If there is one of each, place the missing digit in the empty cell.",
                                    "Check that the placement does not duplicate a digit in the cell's row, column, or box, then count those units again."
                                ]
                            },
                            workedExample: {
                                title: 'Worked Example',
                                paragraphs: [
                                    "Similar to the diagram in the landing, suppose a row contains 1, 2, 3, 4, 5, 6, 7, and 9, with one cell still empty. The only digit missing from the row is 8, so the empty cell must contain 8.",
                                ],

                                diagram: (
                                    <svg
                                        viewBox="0 0 720 84"
                                        className="h-auto w-full text-gray-700 dark:text-gray-200"
                                        role="img"
                                        aria-labelledby="counting-row-title counting-row-description"
                                    >
                                        <title id="counting-row-title">Counting the missing digit in a Sudoku row</title>
                                        <desc id="counting-row-description">
                                            A row contains digits 1 through 8 and one highlighted empty cell. The missing digit is 9.
                                        </desc>
                                        <rect
                                            x="560"
                                            y="0"
                                            width="80"
                                            height="84"
                                            className="fill-amber-100 dark:fill-amber-900/60"
                                        />
                                        {Array.from({ length: 7 }, (_, index) => (
                                            <text
                                                key={index}
                                                x={index * 80 + 40}
                                                y="54"
                                                textAnchor="middle"
                                                className="fill-current text-2xl font-semibold"
                                            >
                                                {index + 1}
                                            </text>
                                        ))}
                                        {Array.from({ length: 10 }, (_, index) => (
                                            <line
                                                key={`vertical-${index}`}
                                                x1={index * 80}
                                                y1="0"
                                                x2={index * 80}
                                                y2="84"
                                                stroke="currentColor"
                                                strokeWidth={index % 3 === 0 ? 3 : 1}
                                            />
                                        ))}
                                        <line x1="0" y1="0" x2="720" y2="0" stroke="currentColor" strokeWidth="3" />
                                        <line x1="0" y1="84" x2="720" y2="84" stroke="currentColor" strokeWidth="3" />
                                        {/* Adding the number, 9, here*/}
                                        <text
                                            x="680"
                                            y="54"
                                            textAnchor="middle"
                                            className="fill-current text-2xl font-semibold"
                                        >
                                            9
                                        </text>
                                    </svg>
                                ),
                                diagramCaption: "Digits 1–7, and 9 are present; the highlighted cell must be 8.",
                                note: "Before entering it, check that 9 is not already in the cell's column or 3×3 box. Then update the affected units: the new 9 may leave another row, column, or box with just one empty cell.",
                                noteIcon: "👷‍♀️"
                            },
                            commonMistakes: {
                                title: 'Common Mistakes to Avoid',
                                description: "Keep these points in mind while counting:",
                                items: [
                                    "Do not guess a cell's value just because you know which digits are missing from a unit with multiple empty cells.",
                                    "Make sure you have checked all filled cells in the row, column, or box; overlooking one can make you count the wrong missing digit.",
                                    "After placing a digit, recheck its row, column, and box for duplicates and newly completed units.",
                                ]
                            }
                        }} />
                </main >
            </Layout >
        </ThemeProvider >
    );
}