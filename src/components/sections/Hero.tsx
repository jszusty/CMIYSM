'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { useLang } from '@/context/LangContext';

export const Hero = () => {
    const { t } = useLang();

    return (
        <section className="pt-32 pb-20 sm:pt-40 sm:pb-32 min-h-[90vh] flex items-center">
            <Container>
                <Container>
                    <div className="flex flex-col items-center justify-center gap-12 pt-10">
                        {/* Image - Main Focus */}
                        <div className="relative w-full max-w-2xl aspect-[723/648] shadow-2xl">
                            <Image
                                src="/images/cover.jpeg"
                                alt="Catch Me If You See Me Album Cover"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Text Content - Centered Below */}
                        <div className="text-center space-y-8 max-w-2xl">
                            <h1 className="sr-only">
                                {t.hero.title}
                            </h1>
                            <p className="text-xl sm:text-2xl text-black font-medium text-center italic">
                                {t.hero.hook}
                            </p>
                            <div className="pt-4">
                                <Button onClick={() => document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' })}>
                                    {t.hero.cta}
                                </Button>
                            </div>
                        </div>
                    </div>
                </Container>
            </Container>
        </section>
    );
};
