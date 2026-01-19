'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

export const LanguageSwitch = () => {
    const { lang, setLang } = useLang();

    return (
        <button
            onClick={() => setLang(lang === 'pl' ? 'en' : 'pl')}
            className="text-sm font-black tracking-widest text-black hover:text-gray-700 transition-colors uppercase"
        >
            {lang}
        </button>
    );
};
