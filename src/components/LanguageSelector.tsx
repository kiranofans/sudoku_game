import React from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@/i18n';
import Dropdown from './Dropdown';
import Tooltip from './Tooltip';

const LanguageSelector: React.FC = () => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.resolvedLanguage || 'en';

    return (
        <Dropdown
            trigger={
                <Tooltip text={t('language.changeLanguage')}>
                    <button
                        className="theme-icon-button"
                        aria-label={t('language.changeLanguage')}
                        title={t('language.changeLanguage')}
                    >
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="theme-icon-img"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
                            <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M3 9h18M3 15h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                    </button>
                </Tooltip>
            }
        >
            {SUPPORTED_LANGUAGES.map(({ code, label }) => (
                <button
                    key={code}
                    className={`theme-menu-item ${currentLang === code ? 'active' : ''}`}
                    onClick={() => i18n.changeLanguage(code)}
                >
                    {label}
                </button>
            ))}
        </Dropdown>
    );
};

export default LanguageSelector;
