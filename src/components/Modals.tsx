import { useTranslation } from '../i18n';
import React from 'react';
import Dropdown from './Dropdown';
import { trackGA4Event } from '@/lib/analytics';


interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: React.ReactNode;
    children: React.ReactNode;
    closeable?: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, closeable = true }) => {
    if (!isOpen) return null;

    const handleBackdropClick = () => {
        if (closeable) onClose();
    };

    return (
        <div className="instructions-overlay" onClick={handleBackdropClick}>
            <div className="instructions-content space-y-2 max-w-400" onClick={(e) => e.stopPropagation()}>
                {closeable && <button className="instruct-close-btn" onClick={onClose} aria-label="Close modal"></button>}
                <h3 className="content-title">{title}</h3>
                {children}
            </div>
        </div>
    );
};


// export const InstructionsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
//     const { t } = useTranslation();
//     return (
//         <Modal isOpen={isOpen} onClose={onClose} title={<b className="text-2xl">{t("nav.quickGuide")}</b>}>
//             <div className="w-full space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed mt-4 mb-4">
//                 <div className="rounded-lg border border-blue-200 bg-blue-50 p-2 dark:border-blue-900/50 dark:bg-blue-950/30">
//                     <h3 className="text-center mb-1 font-semibold text-blue-900 dark:text-blue-200 mx-w-500">
//                         {t("quickGuideDropdown.regSudokuObj")}
//                     </h3>
//                     <p className='text-center'>
//                         To win, fill every <a href="">domain</a> (row, column, and 3×3 box) with the numbers
//                         <strong>1–9</strong>, using each number only once.
//                     </p>
//                 </div>
//             </div>

//             <ol className="space-y-3 ml-6 mr-6 text-left list-decimal">
//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         {t("quickGuideDropdown.selectCell")}
//                     </p>
//                     <p>
//                         {t("quickGuideDropdown.selectCellDesc")}
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Enter a number
//                     </p>
//                     <p>
//                         Use the keyboard or the on-screen number pad to enter a number from
//                         <strong>1–9</strong>.
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Use Pencil Mode
//                     </p>
//                     <p>
//                         Not sure which number fits? Turn on
//                         <strong>Pencil Mode</strong> to add possible numbers to a cell.
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Made a mistake?
//                     </p>
//                     <p>
//                         Use the <strong>Eraser</strong> to remove an entered number or
//                         pencil note.
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Stuck?
//                     </p>
//                     <p>
//                         You can use up to <strong>3 hints</strong> per game to help solve
//                         tricky cells.
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Watch your mistakes
//                     </p>
//                     <p>
//                         The game ends after <strong>10 mistakes</strong>.
//                     </p>
//                 </li>

//                 <li>
//                     <p className="mb-1 font-semibold text-gray-900 dark:text-white">
//                         Win the game
//                     </p>
//                     <p>
//                         Fill all empty cells correctly and complete the puzzle without any
//                         red numbers showing.
//                     </p>
//                 </li>
//             </ol>

//             <div className="mt-6 border-t border-gray-200 pt-4 dark:border-gray-700">
//                 <a
//                     href="/detailedGudie"
//                     className="inline-flex items-center font-medium text-blue-600 transition hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
//                 >
//                     Learn how SudokuPlays works
//                     <svg
//                         className="ml-1 h-4 w-4"
//                         viewBox="0 0 20 20"
//                         fill="currentColor"
//                         aria-hidden="true"
//                     >
//                         <path
//                             fillRule="evenodd"
//                             d="M7.21 14.77a.75.75 0 0 1 .02-1.06L10.94 10 7.23 6.29a.75.75 0 1 1 1.06-1.06l4.24 4.24a.75.75 0 0 1 0 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0Z"
//                             clipRule="evenodd"
//                         />
//                     </svg>
//                 </a>
//             </div>
//         </Modal >
//     );
// }

export const InstructionsDropdown: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    isDiagonalSudoku?: boolean;
}> = ({ isOpen, onClose, isDiagonalSudoku = false }) => {
    const { t } = useTranslation();

    return (
        <Dropdown
            isOpen={isOpen}
            onClose={onClose}
            className="absolute top-[120%] right-0 z-[10010]"
        >
            <div
                className="w-[min(92vw,400px)] max-h-[60vh] overflow-y-auto p-5 text-left text-sm"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-md font-bold text-gray-900 dark:text-white">
                        {t("nav.quickGuide")}
                    </h3>
                    <div className="">
                        <a
                            href="/detailedGuide/"
                            onClick={() => trackGA4Event('help_link_click', { link_location: 'quick_guide' })}
                            className="inline-flex items-center font-medium text-blue-600 transition hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
                        >
                            {t("quickGuideDropdown.howItWorksLink")}
                            <svg
                                className="ml-1 h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M7.21 14.77a.75.75 0 0 1 .02-1.06L10.94 10 7.23 6.29a.75.75 0 1 1 1.06-1.06l4.24 4.24a.75.75 0 0 1 0 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </a>
                    </div>
                </div>
                <div className="w-full space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed mt-4 mb-4">
                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-2 dark:border-blue-900/50 dark:bg-blue-950/30">
                        <h3 className="text-md text-center font-semibold text-blue-900 dark:text-blue-200 mx-w-500">
                            {isDiagonalSudoku && isDiagonalSudoku ? (
                                <>{t("quickGuideDropdown.xSudokuObj")}</>
                            ) : (
                                <>{t("quickGuideDropdown.regSudokuObj")}</>
                            )}
                        </h3>
                        <p className='text-center text-sm'>

                            {isDiagonalSudoku && isDiagonalSudoku ? (
                                <>{t("quickGuideDropdown.xSudokuObjDesc1")} <strong>1–9</strong> {t("quickGuideDropdown.xSudoku1to9Desc2")}</>
                            ) : (
                                <>{t("quickGuideDropdown.regSudokuObjDesc1")} <a href="">{t("quickGuideDropdown.linkedDomain")}</a> {t("quickGuideDropdown.regSudokuObjDesc2")}
                                    <strong>{t("quickGuideDropdown.boldRegSudoku1to9")}</strong> {t("quickGuideDropdown.regSudokuObjDesc3")}</>
                            )}
                        </p>
                    </div>
                </div>

                <ol className="space-y-3 ml-6 mr-6 text-left list-decimal">
                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.selectCell")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.selectCellDesc")}
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.enterNum")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.enterNumDesc")}
                            <strong>{t("quickGuideDropdown.boldEnterNum1to9")}</strong>
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.usePencile")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.usePencileDesc1")}
                            <strong>{t("quickGuideDropdown.boldPencileMode")}</strong>{t("quickGuideDropdown.usePencileDesc2")}
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.madeMistake?")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.madeMistakeDesc1")}
                            <strong>{t("quickGuideDropdown.boldEraser")}</strong>{t("quickGuideDropdown.madeMistakeDesc2")}
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.stuck?")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.stuckDesc1")}
                            <strong>{t("quickGuideDropdown.bold3hints")}</strong>{t("quickGuideDropdown.stuckDesc2")}
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.watchMiss")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.watchMissDesc")}
                            <strong>{t("quickGuideDropdown.bold10Miss")}</strong>
                        </p>
                    </li>

                    <li>
                        <p className="mb-1 font-semibold text-gray-900 dark:text-white">
                            {t("quickGuideDropdown.winGame")}
                        </p>
                        <p>
                            {t("quickGuideDropdown.winGameDesc")}
                        </p>
                    </li>
                </ol>

            </div>
        </Dropdown >
    );
}

// export const AccessibilityModal:React.FC<{isOpen: boolean; onClose:()=>void;}>= ({isOpen, onClose})=>{
//     React.useEffect(()=>{
//         if(isOpen){

//         }
//     },[isOpen])
// }
export const AdModal: React.FC<{ isOpen: boolean; onClose: () => void; onAdComplete: () => void }> = ({ isOpen, onClose, onAdComplete }) => {
    const [timeLeft, setTimeLeft] = React.useState(10); // 10 second delay
    const [isCounting, setIsCounting] = React.useState(false);

    React.useEffect(() => {
        if (isOpen) {
            setTimeLeft(10);
            setIsCounting(true);
        } else {
            setIsCounting(false);
        }
    }, [isOpen]);

    React.useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isCounting && timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0) {
            setIsCounting(false);
        }
        return () => clearTimeout(timer);
    }, [isCounting, timeLeft]);

    const handleClaimHint = () => {
        onAdComplete();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Watch Ad for a Hint" closeable={timeLeft === 0}>
            <div style={{ textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <p>Support us by watching a short ad to earn 1 extra hint!</p>
                <div className="ads-part" style={{ width: '100%', minHeight: '250px', margin: '0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', borderRadius: '8px', border: '1px dashed #ccc', position: 'relative' }}>
                    {/* The Google AdSense script code snippet provided by the user */}
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6867248544126643"
                        crossOrigin="anonymous"></script>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>[Ad Unit Placeholder]</p>

                    {timeLeft > 0 && (
                        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>
                            Wait {timeLeft}s to claim
                        </div>
                    )}
                </div>
                <button
                    onClick={handleClaimHint}
                    disabled={timeLeft > 0}
                    className="new-game-btn"
                    style={{
                        width: 'auto',
                        padding: '10px 30px',
                        opacity: timeLeft > 0 ? 0.5 : 1,
                        cursor: timeLeft > 0 ? 'not-allowed' : 'pointer'
                    }}
                >
                    {timeLeft > 0 ? `Wait ${timeLeft}s...` : 'Claim Hint'}
                </button>
            </div>
        </Modal>
    );
};
export const PauseModal: React.FC<{ isOpen: boolean; onResume: () => void }> = ({ isOpen, onResume }) => {
    const { t } = useTranslation();
    return (
        <div
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm z-30 flex justify-center items-center p-4 rounded-2xl transition-all duration-300 ease-out ${isOpen
                ? "opacity-100 pointer-events-auto visible"
                : "opacity-0 pointer-events-none invisible"
                }`}
            onClick={onResume}
            role="dialog"
            aria-modal="true"
            aria-label={t("game.paused")}
        >
            <div
                className={`bg-white/95 dark:bg-[#1a1a1a]/95 w-[90%] max-w-[340px] rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col items-center overflow-hidden backdrop-blur-2xl border border-white/30 dark:border-white/10 p-6 sm:p-8 text-center transition-all duration-300 ease-out ${isOpen
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95"
                    }`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-4xl mb-3 animate-pulse">⏸️</div>
                <h3 className="text-xl font-black mb-2 text-black dark:text-white">{t("game.paused")}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    {t('game.pausedDescription')}
                </p>
                <button
                    onClick={onResume}
                    className="new-game-btn cursor-pointer"
                    style={{ padding: '12px 28px', fontSize: '1.05rem' }}
                >
                    {t("game.resumeGame")}
                </button>
            </div>
        </div>
    );
};
