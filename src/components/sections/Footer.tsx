'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { useLang } from '@/context/LangContext';

export const Footer = () => {
    const { t } = useLang();

    return (
        <footer className="py-12 bg-white border-t border-gray-100">
            <Container className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 font-light">
                <p>
                    &copy; {new Date().getFullYear()} Catch Me If You See Me
                    <span className="mx-2">|</span>
                    Jacek Szust. All rights reserved.
                </p>
                <div className="flex gap-6">
                    <a href="/privacy" className="hover:text-black transition-colors">{t.footer.privacy}</a>
                    <a href="/terms" className="hover:text-black transition-colors">{t.footer.terms}</a>
                    <a href="https://instagram.com/jacek.szust" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Instagram</a>
                    <a href="mailto:jszust@gmail.com" className="hover:text-black transition-colors">{t.footer.contact}</a>
                </div>
            </Container>
        </footer>
    );
};
