import Layout from '@/components/Layout';
import { SmallUiWidgets } from "../components/SmallUiWidgets";
import { getLatestKnownIssues } from '@/components/SmallUiWidgets.tsx';
import { ThemeProvider } from '@/components/ThemeContext';

const { ChangelogEntry } = SmallUiWidgets;
const { Timeline } = SmallUiWidgets;
const { KnownIssuesBox } = SmallUiWidgets;
const issues = getLatestKnownIssues();

function ChangeLog({ }) {
    return (
        <ThemeProvider>
            <>
                <meta name="description" content="It's the change log" />
                <Layout>
                    <main className="w-full max-w-4xl mx-auto px-6 py-24 text-left flex-1">
                        {/* Title */}
                        <h1 className="text-3xl font-bold text-center mb-12 dark:text-white">
                            What's New?
                        </h1>
                        <KnownIssuesBox
                            items={issues} />
                        <Timeline>
                            <ChangelogEntry
                                date={'2026-12-18'}
                                version={'v1.0.1'}
                                title={'Minor Improvements & Bug Fixes'}
                                items={[
                                    <>Updated  <a href="/about">About</a> and <a href="/contact">Contact</a> page.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-12-13'}
                                version={'v1.0.1'}
                                title={'Improvements & Features'}
                                items={[
                                    <>Added Intermediate technique <a href="/xWing">X Wing</a>, and advanced technique <a href='/xyzWing'>Wings (XY & XYZ)</a>, <a href='/skyscraper'>Skyscraper</a>, <a href='/twoStringKite'>Two-String Kite</a>, and <a href='/simpleColoring'>Simple Coloring</a> pages.</>,
                                    <>Modified <a href='/sudokuTips'>Tips</a> page and relavant widgets' UI layout.</>,
                                    <>Fixed <a href="/nakedSubsets">Naked Subsets</a> page path issue on this What's new page.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-12-12'}
                                version={'v1.0.1'}
                                title={'Improvements & Features'}
                                items={[
                                    <>Added <a href="/nakedSubsets">Naked Subsets</a>, <a href='/hiddenSubsets'>Hidden Subsets</a>, and <a href='/pointingClaiming'>Poiting & Claiming</a> technique pages for intermediate level.</>,
                                    <>Modified <a href='/sudokuTips'>Tips</a> page and relavant widgets' UI layout.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-12-05'}
                                version={'v1.0.1'}
                                title={'Improvements & Features'}
                                items={[
                                    <>Added <a href="/hiddenSingle">Hidden Single</a> and <a href='/nakedSingle'>Naked Single</a> technique pages for beginners.</>,
                                    <>Changed <a href="/counting">Counting</a> page title to "Counting / Full House".</>,
                                    <>Modified <a href='/sudokuTips'>Tips</a> page and relavant widgets' UI layout.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-12-05'}
                                version={'v1.0.1'}
                                title={'Improvements & Features'}
                                items={[
                                    <>Added <a href="/crossHatching">Cross-Hatching</a> and <a href='/counting'>Counting</a> technique pages for beginners.</>,
                                    <>Modified <a href='/sudokuTips'>Tips</a> page UI layout.</>

                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-12-02'}
                                version={'v1.0.1'}
                                title={'Improvements & Bug Fixes'}
                                items={[
                                    <>Past dates in the daily puzzle calendar now start a fresh game for the active Sudoku variant, while future dates are disabled.</>,
                                    <>Daily puzzle completion marks and difficulty levels are saved locally by date and variant, and remain available beyond the 24-hour score reset.</>,
                                    <>Fixed server-rendering access to local storage, invalid SVG attributes, and nested paragraph markup that caused hydration warnings.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-11-30'}
                                version={'v1.0.1'}
                                title={'Improvement & Feature'}
                                items={[
                                    <>Added Sudoku Variants section in <a href="/">Home</a> page's side content.</>,
                                    <>Added a new <a href="/sudokuVariants">Sudoku Variant</a> game page to play other Sudoku games.</>,
                                    <>Also added detailed play guide for each Sudoku game in the Sudoku Variant game page.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-11-24'}
                                version={'v1.0.1'}
                                title={'Improvement & Feature'}
                                items={[
                                    <>Tried to change the site's logo which may be subjected to change later.</>,
                                    <>Removed Umami analytics, and replaced with Google Analytics.</>,
                                    <>Roughly updated the <a href="/privacyPolicy">Privacy Policy</a> and <a href="/termsAndConditions">Terms And Conditions</a> pages.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-11-15'}
                                version={'v1.0.0'}
                                title={'Improvement & New Feature'}
                                items={[
                                    <>Added <a href='/' className=''>Diagonal Sudoku (X Sudoku)</a> board, another way to play Sudoku.</>,
                                    <>When the user switches between Sudoku variants, the countdown timer resets.</>,
                                    <>Smoothed the resume modal's transition animation and scoped it to cover only the Sudoku game area instead of the entire page.</>,
                                    <>Implemented Diagonal Sudoku completion rule, player has to also fill the two diagonals in the center with non-repeated 1 - 9.</>
                                ]}
                            />
                            <ChangelogEntry
                                date={'2026-11-05'}
                                version={'v1.0.0'}
                                title={'Improvement'}
                                items={[
                                    <>Updated & modified <a href="/PrivacyPolicy">Privacy Policy</a> and <a href="/TermsAndConditions">Terms & Conditions</a>.</>,
                                    <>Making the in page navigation menu auto scrolling/jumping to remaining items and applied it to Privacy Policy & Terms & Conditions pages.</>,
                                ]} />
                            <ChangelogEntry
                                date={'2026-11-03'}
                                version={'v1.0.0'}
                                title={'Improvements'}
                                items={[
                                    <>Added brief introduction text content to <a href="/">Homepage</a>.</>,
                                    <>Refined UI and text contents</>,
                                    <>Configured security headers.</>

                                ]} />
                            <ChangelogEntry
                                date="2026-10-06"
                                version="v1.0.0"
                                title="Bug Fixed"
                                items={
                                    [
                                        <>Fixed the issue of page level navigation menu of How SudokuPlays Works page.</>
                                    ]
                                }
                            />
                            <ChangelogEntry
                                date="2026-10-04"
                                version="v1.0.0" title="Improvements & Features"
                                items={[
                                    <>Refined navigation tabs for How SudokuPlays Works page.</>,
                                    <>Refined & improved Tips page navigation menu.</>,
                                    <>Fixed the Tips page navigation clicking issue.</>,
                                    <>Fixed the gap between page level navigation and the site level navigation for mobile portrait screens.</>,
                                    <>Tried to fix Homepage UI glitch on mobile portrait screens.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-09-13"
                                version="v1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>Added new Game Difficulties section to <a href="\detailedGuide">How SudokuPlays Works?</a> page</>,
                                    <>Added brief & concise introduction below the help page title, and moved old sentence to the Objective section</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-09-10"
                                version="v1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>Added What's New? beside site title</>,


                                ]}
                            />
                            <ChangelogEntry
                                date="2026-09-1"
                                version="v1.0.0" title="Improvements & Bugs"
                                items={[
                                    <>Roughly finished the <a href="\detailedGuide">How SudokuPlays Works</a> page, and added share boxes to the page.</>,
                                    <>Fixed the script type warning of astro and building errors.</>,
                                    <>Modified Known Issues box colors in dark theme mod, and wording.</>,
                                    <>Modified <a href="\sudokuTips">Tips</a> page's wording and internally linked to How SudokuPlays Works page.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-08-30"
                                version="v1.0.0" title="Improvements & Features"
                                items={[
                                    <>Moved FAQ menu item to the footer</>,
                                    <>Added How SudokuPlays Works Guide Page and put "Under Construction" Notice.</>,
                                    <>Brought footer to front when the Sudoku game pauses, so that users can still interact with the footer.</>,
                                ]}
                            />

                            <ChangelogEntry
                                date="2026-08-25"
                                version="v1.0.0" title="Improvements & Features"
                                items={[
                                    <>Fixed the help icon button clicking/tapping problem.</>, ,
                                    <>Simplified How To modal and made it a dropdown.</>,
                                    <>Resized the site title to make it smaller.</>,
                                    <>Fixed the top menu priority when game is paused.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-06-22"
                                version="1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>Added social media handles for sharing template, and put them on the About page and the Game completion modal.</>,
                                    // <>Changed the color of correctly inputted cells to gray for better distinguishing betwween crossing Highlighting and user-inputted numbers.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-06-14"
                                version="1.0.0"
                                title="Bug Fix"
                                items={[
                                    <>Fixed What's new? page's 404 problem on mobile</>,
                                    <>Fixed the site's 404</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-05-11"
                                version="1.0.0"
                                title="Improvements"
                                items={[
                                    <>Modified the number pad on mobile portrait screens for bigger finger tips and better precision.</>,
                                    <>Made the known issues box expandable and collapsable</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-05-08"
                                version="1.0.0"
                                title="Improvements"
                                items={[
                                    <>Updated the <a href="/termsAndConditions">Terms & Conditions</a> page and checked typo.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-05-07"
                                version="1.0.0"
                                title="Improvements"
                                items={[
                                    <>Updated <a href="/about">About</a>, <a href="/sudokuTips">Tips</a>, and <a href="/faq">FAQ</a> Pages.</>,
                                    <>Updated the <a href="/privacyPolicy">Privacy Policy</a>.</>,
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-05-06"
                                version="1.0.0"
                                title="Improvements"
                                items={[
                                    <>Added one more Q&A to FAQ page</>,
                                    <>Optimized the project to reduce bundle size</>,
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-28"
                                version="1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>Added auto-pause when player didn't do anything for 2 minutes or away from the tab. </>,
                                    <>Added Game Pause popup once player pauses the timer/game.</>,
                                    <>
                                        Added score history widget, which refreshes every 24 hours.
                                    </>,
                                    <>
                                        Adjusted score widget UI due to new history widgeton mobile portrait screens.
                                    </>,
                                    <>
                                        Changed scoring calculation for hard and expert difficulties, and adjusted the timer penalty multiplier.</>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-22"
                                version="1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>Updated <a href="https://sudokuplays.com/changeLog">What's New?</a> page</>,
                                    <>Updated the Terms & Conditions.</>,
                                    <>Changed the color of timer controll button for dark theme.</>,
                                    <>Updated instructions modal for better understanding of the game.</>,
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-21"
                                version="1.0.0"
                                title="Improvements &Bug Fixes"
                                items={[
                                    <>Disabled landscape rotation on iPhones (iPads unaffected).</>,
                                    <>Improved UI compatibility for newer iPhones in portrait mode.</>,
                                    <>Found and fixed the bug that the score is not reset while reseting the current game.</>,
                                    <>
                                        Fixed the UI bug on old and new iPhone models, especially with known issues box.
                                    </>
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-20"
                                version="1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <>
                                        <b>Juicy UI / Success Feedback: </b><br />
                                        Added a Validation Ripple Effect animations at completetion of a domain.
                                    </>,
                                    <><b>Validated Domain Anchoring & Interactive Immutability: </b><br />

                                        Once completed, the values are "anchored" (fixed) so the player can't accidentally
                                        break what they’ve already solved, but the cell isn't "dead" or "disabled." It still participates in
                                        the Cross-Highlighting or Selection State so the player can use it as a reference for the rest of the board.</>

                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-16"
                                version="1.0.0"
                                title="Improvements & Bug Fixes"
                                items={[
                                    <>Fixed the bug in the remaining-number counter:
                                        <br />incorrect inputs were being counted as valid entries, which caused the remaining counts for digits 1–9 to be miscalculated during gameplay.</>,
                                    <>
                                        Revised the final score calculation to deduct the product of total time used and the difficulty multiplier from the base score.
                                    </>,
                                    <>
                                        Updated <a href="https://sudokuplays.com/privacyPolicy">Privacy Policy</a> for regional compliance.
                                    </>

                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-14"
                                version="1.0.0"
                                title="Improvements & New Features"
                                items={[
                                    <>Improved <a href="https://sudokuplays.com/contact">Contact</a> page by replacing the old design with a working emil contact form,
                                        enabling users to send messages directly to the site owner via EmailJS integration.
                                    </>,
                                ]
                                } />
                            <ChangelogEntry
                                date="2026-04-13"
                                version="1.0.0"
                                title="Bug Fixes"
                                items={[
                                    <>Fixed the issue regarding game timer that
                                        does not reset in case of starting new game,
                                        reset current game, or changing difficulty.
                                    </>,
                                    <>Fixed the React 404 problem during hard refresh.</>,
                                ]}
                            />
                            <ChangelogEntry
                                date="2026-04-11"
                                version="1.0.0"
                                title="Improvements & Features"
                                items={[
                                    <> Added a play/pause button for the countdown timer, allowing players to pause and resume gameplay anytime for a more relaxed and enjoyable experience.
                                        To try the new feature, go to homepage by clicking <a href="/" className="underline hover:text-blue-500">here</a>.
                                    </>,
                                    <> Added a <a href="/changeLog" className="underline hover:text-blue-500">What's New?</a> page that displays version updates and changelogs to help players clearly understand what has been added, improved, or fixed over time. This ensures users are never confused after updates and can easily track the evolution of the game.

                                        <br /><br />

                                        Since this project is developed by a very small team (primarily a solo developer with occasional AI assistance), the changelog also serves as a transparent development log that shows continuous progress, even when updates are incremental or behind-the-scenes.
                                    </>,
                                    <>Added <a href="/sudokuTips" className="underline hover:text-blue-500">Tips</a>, <a href="/faq" className="underline hover:text-blue-500">FAQ</a>, and <a href="/about" className="underline hover:text-blue-500">About</a> pages to help players learn Sudoku more easily, improve their skills over time, and learn more about this site. </>
                                ]}
                            />
                        </Timeline >
                    </main>
                </Layout>
            </>
        </ThemeProvider >);
}
export default ChangeLog;