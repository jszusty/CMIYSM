'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

export const LanguageSwitch = () => {
    const { lang, setLang } = useLang();

    return (
        <button
            onClick={() => setLang(lang === 'pl' ? 'en' : 'pl')}
            className="text-sm font-medium tracking-widest hover:text-gray-600 transition-colors uppercase"
        >
            {lang}
        </button>
    );
};
