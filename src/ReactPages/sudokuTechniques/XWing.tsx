import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext';
import TechniquePage from '@/components/TechniqueTemplate';
import { DigitMap } from '@/components/SmallUiWidgets';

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