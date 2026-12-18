import Layout from '@/components/Layout';
import { ThemeProvider } from '@/components/ThemeContext.tsx';
import ShareBoxes from '@/components/ShareBoxes';
import OutlinedCard, { Breadcrumb } from '@/components/SmallUiWidgets';

function About({ }) {
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '4rem 2rem 6rem', maxWidth: '900px', textAlign: 'left', flex: '1 0 auto' }}>
                    <div className="w-full text-left">
                        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
                    </div>

                    <div className="mb-6 mt-6">
                        <h1 className="mb-4 text-3xl font-bold dark:text-white">About Sudoku Plays</h1>
                        <p className="leading-[1.6]">
                            Sudoku Plays is a free, fast, and distraction-free place to play Sudoku in your browser,
                            and to learn how to solve harder puzzles. There are no downloads, accounts, or sign-ups.
                            You open the page and start playing.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <section>
                            <h2 className="text-xl font-semibold">What You Can Do Here</h2>
                            <p className="mt-2 mb-2 text-md leading-relaxed">
                                The game is built to stay out of your way, on a phone or on a desktop.
                            </p>
                            <OutlinedCard icon="🎮" bgColor="bg-orange-50">
                                <ul className="list-disc space-y-2 pl-4 text-md leading-relaxed">
                                    <li>Play <a href="/">Classic Sudoku</a> and other variants, like <a href="/sudokuVariants/">Diagonal Sudoku (X Sudoku)</a>, with more coming soon.</li>                                    <li>Choose from five difficulty levels, from Very Easy to Expert.</li>
                                    <li>Take on the daily puzzle calendar, and revisit past days at your own pace.</li>
                                    <li>Use pencil notes, the eraser, and up to three hints per game.</li>
                                    <li>Play with touch, mouse, or keyboard. The game pauses automatically when you step away.</li>
                                    <li>Pick up where you left off: your progress is saved in your browser.</li>
                                </ul>
                            </OutlinedCard>
                        </section>

                        <section>
                            <h2 className="pt-2 text-xl font-semibold">Learn to Solve Harder Puzzles</h2>
                            <p className="mt-2 text-md leading-relaxed">
                                Sudoku is a logic puzzle, and every puzzle can be solved without guessing. The{' '}
                                <a href="/sudokuTips/">Tips section</a> teaches twelve solving techniques,
                                from beginner to advanced: cross-hatching, counting (full house), naked and hidden singles,
                                naked and hidden pairs and triples, pointing and claiming, X-Wing, XY-Wing and XYZ-Wing,
                                Skyscraper, Two-String Kite, and Simple Coloring.
                            </p>
                            <p className="mt-2 text-md leading-relaxed">
                                Each guide explains the logic behind the technique, shows it on a diagram, walks through a worked example,
                                and lists the mistakes that trip people up. You can also read how the game itself works on the{' '}
                                <a href="/detailedGuide/">How It Works</a> page, check the rules of X Sudoku in the{' '}
                                <a href="/sudokuVariantsGuide/">variant guide</a>, or find quick answers in the{' '}
                                <a href="/faq/">FAQ</a>.
                            </p>
                        </section>

                        <section>
                            <h2 className="pt-2 text-xl font-semibold">Who Makes It</h2>
                            <p className="mt-2 text-md leading-relaxed">
                                I build and maintain Sudoku Plays myself, with occasional help from AI tools for drafting and code.
                                I review every guide and check that each example really follows the logic of the technique it teaches.
                                You can see the other things I build on{' '}
                                <a href="https://github.com/kiranofans" target="_blank" rel="noopener noreferrer">GitHub</a>.
                            </p>
                            {/* Add a sentence or two about your own background with Sudoku or software here. It builds trust. */}
                            <p className="mt-2 text-md leading-relaxed">
                                The site keeps improving. New features, techniques, and fixes are listed on the{' '}
                                <a href="/changeLog/">What’s New</a> page, so you can see how it changes over time.
                            </p>
                        </section>

                        <section>
                            <h2 className="pt-2 text-xl font-semibold">Privacy and Ads</h2>
                            <p className="mt-2 text-md leading-relaxed">
                                Your game progress and daily-puzzle marks are stored in your own browser. The site uses Google Analytics
                                to understand which pages are used and how to improve them. Sudoku Plays is free to use, and if ads are
                                shown, they are served by Google AdSense, which may use cookies to show relevant ads. The{' '}
                                <a href="/privacyPolicy/">Privacy Policy</a> explains what is collected and how to
                                control it, and the <a href="/termsAndConditions/">Terms and Conditions</a> cover
                                the rules for using the site.
                            </p>
                        </section>

                        <section>
                            <h2 className="pt-2 text-xl font-semibold">Get in Touch</h2>
                            <p className="mt-2 text-md leading-relaxed">
                                Found a bug, spotted a mistake in a guide, or want a new Sudoku variant or technique added? Send a
                                message through the <a href="/contact/">contact form</a>. Feedback helps decide what
                                gets built next.
                            </p>
                            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Last updated: December 2026</p>
                        </section>

                        <div className="mt-6 flex text-center">
                            <ShareBoxes />
                        </div>
                        <div className="max-w-[200px] justify-center mt-[2rem] mx-auto">
                            <a
                                href="/"
                                className="new-game-btn"
                                style={{
                                    textDecoration: 'none',
                                    display: 'inline-block',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    lineHeight: '1.4',
                                }}
                            >
                                Play Sudoku
                            </a>
                        </div>
                    </div>
                </main >
            </Layout >
        </ThemeProvider >
    );
}

export default About;
