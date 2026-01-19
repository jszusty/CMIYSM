'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { useLang } from '@/context/LangContext';

export const About = () => {
    const { t } = useLang();

    return (
        <section className="py-20 bg-white">
            <Container>
                <div className="max-w-3xl mx-auto text-center px-4">
                    <p className="text-lg sm:text-xl text-gray-700 font-light whitespace-pre-line leading-relaxed">
                        {t.about.description}
                    </p>
                    <div className="w-16 h-px bg-gray-200 mx-auto mt-12"></div>
                </div>
            </Container>
        </section>
    );
};
