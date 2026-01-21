'use client';

import { useEffect } from 'react';
import { useLang } from '@/context/LangContext';

export const MetadataManager = () => {
    const { t } = useLang();

    useEffect(() => {
        // Update document title
        document.title = t.metadata.title;

        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', t.metadata.description);
        } else {
            const meta = document.createElement('meta');
            meta.name = "description";
            meta.content = t.metadata.description;
            document.head.appendChild(meta);
        }
    }, [t.metadata.title, t.metadata.description]);

    return null; // This component doesn't render anything
};
