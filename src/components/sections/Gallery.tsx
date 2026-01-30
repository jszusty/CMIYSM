'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { useLang } from '@/context/LangContext';

export const Gallery = () => {
    const { t } = useLang();

    const images = [
        '/images/sample1.jpg',
        '/images/sample2.jpg',
        '/images/sample3.jpg',
        '/images/sample4.jpg',
        '/images/sample5.jpg',
        '/images/sample6.jpg'
    ];

    return (
        <section id="gallery" className="py-20 bg-gray-50">
            <Container>
                <h2 className="text-3xl font-serif mb-12 text-center">{t.gallery.title}</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {images.map((src, i) => (
                        <div key={i} className="aspect-square relative grayscale-0 hover:grayscale transition-all duration-500 cursor-pointer overflow-hidden bg-gray-200">
                            <Image
                                src={src}
                                alt={`Wnętrze albumu Catch Me If You See Me - podgląd ${i + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    ))}
                </div>

                <div className="max-w-3xl mx-auto px-6 py-12 text-gray-800 mt-12">
                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Blok 1: O parach */}
                        <div>
                            <h3 className="text-xl font-bold mb-3">Zdjęcia dobrane w pary</h3>
                            <p className="text-lg leading-relaxed text-gray-700">
                                To nie jest losowy zbiór fotek. Zdjęcia ułożyłem tak, żeby na siebie reagowały.
                                Czasem łączy je kolor, czasem sytuacja. Dwa zdjęcia obok siebie tworzą nową historię i żart,
                                którego nie widać, gdy patrzysz na nie osobno. To gra w skojarzenia.
                            </p>
                        </div>

                        {/* Blok 2: O wykonaniu i prezencie */}
                        <div>
                            <h3 className="text-xl font-bold mb-3">Papier i inspiracja</h3>
                            <p className="text-lg leading-relaxed text-gray-700">
                                To konkretnie wydany <strong>album fotografii ulicznej</strong>. Twarda oprawa,
                                porządny papier i druk, który wyciąga detale. Jeśli szukasz <strong>prezentu dla fotografa</strong>{' '}
                                lub po prostu inspiracji, by zacząć uważniej obserwować miasto – ta książka jest dla Ciebie.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};
