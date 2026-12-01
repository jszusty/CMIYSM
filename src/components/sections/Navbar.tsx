'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { LanguageSwitch } from '../LanguageSwitch';
import Link from 'next/link';
import { SALES_ENABLED } from '@/lib/sales';
import { useLang } from '@/context/LangContext';

export const Navbar = () => {
    const { t } = useLang();

    return (
        <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
            <Container className="flex justify-between items-center h-20">
                <Link href="/" className="text-xl font-serif font-black tracking-tight text-black">
                    CATCH ME IF YOU SEE ME
                </Link>
                <div className="flex items-center gap-8">
                    <a href="/#buy" className="hidden sm:block text-sm font-medium text-gray-900 hover:text-black transition-colors">
                        {SALES_ENABLED ? t.buy.cta : t.buy.nav}
                    </a>
                    <LanguageSwitch />
                </div>
            </Container>
        </nav>
    );
};
