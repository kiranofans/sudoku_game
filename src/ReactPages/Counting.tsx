import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import OutlinedCard, { Breadcrumb, LabelBadge, OutlinedButton } from '@/components/SmallUiWidgets';
import "../styles.css";
import ShareBoxes from '@/components/ShareBoxes';

export default function Counting() {
    return (
        <ThemeProvider>
            <Layout>

                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <div className="mb-6 w-full text-left">
                        <Breadcrumb
                            items={[
                                { label: 'Home', href: '/' },
                                { label: 'Sudoku Tips', href: '/sudokuTips#beginner' },
                                { label: 'Counting' },
                            ]}
                        />
                        <LabelBadge
                            icon="✨"
                            title="Beginner technique"
                        />
                    </div>

                    <header className="mb-6 text-center">

                        <h1 className="mb-6 text-3xl font-bold dark:text-white">
                            Counting
                        </h1>
                        <p className="mx-auto max-w-[650px] leading-[1.6] text-ink-muted">
                            Check a row, column, or 3×3 box for the digits from 1 to 9 that are still missing.
                            When one cell is empty, the only missing digit must go there—a move often called a full house.
                        </p>
                    </header>

                    <figure className="mx-auto mb-10 w-full max-w-[720px]">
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
                            <line x1="0" y1="0" x2="720" y2="0" stroke="currentColor" strokeWidth="3" />
                            <line x1="0" y1="84" x2="720" y2="84" stroke="currentColor" strokeWidth="3" />
                        </svg>
                        <figcaption className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">
                            Digits 1–8 are present; the highlighted cell must be 9.
                        </figcaption>
                    </figure>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">
                            What is Counting technique?
                        </h2>
                        <p className="text-md leading-relaxed">
                            Counting is checking a single row, column, or 3×3 box to see which
                            digits from 1 to 9 have not been placed in that unit yet.

                            <br />
                            If the unit has one empty cell, exactly one digit is missing, so
                            that digit is forced. If several cells are empty, counting shows
                            which digits remain but does not, by itself, tell you where each
                            one belongs.
                        </p>

                        <h2 className="text-xl font-semibold pt-2">
                            How to Apply the Technique?
                        </h2>
                        <p className="">
                            Check a nearly completed unit before searching for more complex patterns.
                        </p>

                        <OutlinedCard title={''} icon="📖" bgColor="bg-orange-50" >
                            <ol className=" justify-content list-decimal space-y-2 pl-4 text-md">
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

                        <h2 className="text-xl font-semibold pt-4">
                            Worked Example
                        </h2>
                        <p className="">
                            Similar to the diagram in the landing, suppose a row contains <b>1, 2, 3, 4, 5, 6, 7, and 9</b>, with one cell
                            still empty. The only digit missing from the row is <b>8</b>, so the empty
                            cell must contain <b>8</b>.
                        </p>

                        <figure className="mx-auto mb-6 w-full max-w-[720px]">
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
                            <figcaption className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">
                                Digits <b>1-7, and 9</b> are present; the highlighted cell must be <b>8</b>.
                            </figcaption>
                        </figure>

                        <OutlinedCard
                            icon="👷‍♀️"
                            bgColor="bg-orange-50"
                        >

                            <p className="text-md">
                                Before entering it, check that 9 is not already in the cell's
                                column or 3×3 box. Then update the affected units: the new 9 may
                                leave another row, column, or box with just one empty cell.
                            </p>
                        </OutlinedCard>

                        <h2 className="text-xl font-semibold pt-4">
                            Common Mistakes to Avoid
                        </h2>
                        <p className="">
                            Keep these points in mind while counting:
                        </p>
                        <OutlinedCard
                            icon="💁"
                            bgColor="bg-orange-50"
                        >
                            <ul className="list-disc space-y-2 pl-4 text-md leading-relaxed">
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
                        <div className="w-full text-center mt-[2rem] mx-auto">
                            <ShareBoxes isGameCompleted={false} />

                        </div>

                        <div className="max-w-[200px] justify-center mt-[2rem] mx-auto">
                            <a href="/" className="new-game-btn"
                                style={{
                                    textDecoration: 'none',
                                    display: 'inline-block',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    lineHeight: '1.4',
                                }}>
                                Practice this Technique
                            </a>
                        </div>
                    </div>
                </main>
            </Layout>
        </ThemeProvider >
    );
}