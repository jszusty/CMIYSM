'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { useLang } from '@/context/LangContext';

export const AboutAuthor = () => {
    const { t } = useLang();
    const { author } = t;

    return (
        <section id="about-author" className="py-20 bg-gray-50 text-gray-900">
            <Container>
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-serif mb-12 text-center">{author.title}</h2>

                    <div className="space-y-8 text-lg leading-relaxed font-light">
                        <div className="whitespace-pre-line">
                            {author.bio}
                        </div>

                        {/* Achievements */}
                        <div className="mt-12">
                            <h3 className="text-xl font-medium mb-4">{author.achievements_title}</h3>
                            <ul className="space-y-4">
                                {author.achievements.map((item, index) => (
                                    <li key={index}>
                                        <span className="font-semibold">{item.title}:</span> {item.description}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Publications */}
                        <div className="mt-8">
                            <h3 className="text-xl font-medium mb-2">{author.publications_title}</h3>
                            <p>{author.publications}</p>
                        </div>

                        {/* Exhibitions */}
                        <div className="mt-8">
                            <h3 className="text-xl font-medium mb-2">{author.exhibitions_title}</h3>
                            <p>{author.exhibitions}</p>
                        </div>

                        {/* Activities */}
                        <div className="mt-8">
                            <h3 className="text-xl font-medium mb-2">{author.activities_title}</h3>
                            <p>{author.activities}</p>
                        </div>

                        {/* Social */}
                        <div className="mt-12 text-center">
                            <a
                                href="https://instagram.com/jacek.szust"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block border-b border-black pb-0.5 text-black hover:opacity-70 transition-opacity"
                            >
                                Instagram: @jacek.szust
                            </a>
                        </div>
                    </div>

                    <div className="w-16 h-px bg-gray-300 mx-auto mt-16"></div>
                </div>
            </Container>
        </section>
    );
};
