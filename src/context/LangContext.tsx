'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { content, Content } from './content';
import { MetadataManager } from '@/components/MetadataManager';

type Lang = 'pl' | 'en';

interface LangContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: Content;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export const LangProvider = ({ children }: { children: ReactNode }) => {
    const [lang, setLang] = useState<Lang>('pl');

    // Simple persisted state (optional)
    useEffect(() => {
        const saved = localStorage.getItem('lang') as Lang;
        if (saved && (saved === 'pl' || saved === 'en')) {
            setLang(saved);
        }
    }, []);

    const handleSetLang = (l: Lang) => {
        setLang(l);
        localStorage.setItem('lang', l);
    };

    const value = {
        lang,
        setLang: handleSetLang,
        t: content[lang],
    };

    return (
        <LangContext.Provider value={value}>
            <MetadataManager />
            {children}
        </LangContext.Provider>
    );
};

export const useLang = () => {
    const context = useContext(LangContext);
    if (context === undefined) {
        throw new Error('useLang must be used within a LangProvider');
    }
    return context;
};
