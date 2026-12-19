import { useTranslation } from '../i18n';
import React from 'react';
import { ArrowLinkButtonUI, SudokuVariantsWidget } from './SmallUiWidgets';

{/* Homepage right column */ }
export const HomeSideContent: React.FC = () => {
    const { t } = useTranslation();
    return (
        <aside
            aria-label="Sudoku game information and guide"
            className="w-full max-w-[720px] max-h-[600px] overflow-y-auto lg:max-w-[340px] xl:max-w-[380px] flex-shrink-0 text-left px-2 sm:px-0"
        >
            <div className="divide-y divide-gray-200 dark:divide-gray-700/80">
                {/* Block 1: About this Sudoku game */}
                <section className="pb-4 lg:pt-1">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        {t("homePageRightColumn.aboutSite")}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {t("homePageRightColumn.aboutSiteDescript1")}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-2">
                        {t("homePageRightColumn.aboutSiteDescript2")}
                    </p>
                </section>

                {/* Block 2: How to play */}
                <section className="py-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        {t("homePageRightColumn.sudokuVariantsTitle")}
                    </h2>
                    <p className='text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-2'>
                        {t("homePageRightColumn.sudokuVariantsDepict")}<b>{t("homePageRightColumn.boldSudokuVariations")}</b>:
                        {/* For quick understanding, you can check the <b>Quick Guide</b> dropdown on the top right corner <b>after selecting a Sudoku variation</b>. */}
                    </p>
                    <SudokuVariantsWidget />
                </section>

                {/* Block 3: How to play */}
                <section className="py-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        {t("homePageRightColumn.firstTimePlay")}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-2.5">
                        {t("homePageRightColumn.firstTimePlayDepict1")}<b>{t("nav.quickGuide")}</b>{t("homePageRightColumn.firstTimePlayDepict2")}
                        <b>{t("homePageRightColumn.boldHowSuodkuplaysWorksTitle")}</b>{t("homePageRightColumn.firstTimePlayDepict3")}
                    </p>

                    <ArrowLinkButtonUI
                        label={t("homePageRightColumn.howItWorksLink")}
                        href="/detailedGuide/"
                    />
                </section>

                {/* Block 4: Sudoku tips */}
                <section className="pt-4">
                    <h2 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-2">
                        {t("homePageRightColumn.sudokuTips")}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-2.5">
                        {t("homePageRightColumn.sudokuTipsDepict")}
                    </p>
                    <ArrowLinkButtonUI
                        label={t("homePageRightColumn.tipsLink")}
                        href="/sudokuTips/"
                    />
                </section>
            </div>
        </aside>
    );
};

export default HomeSideContent;

