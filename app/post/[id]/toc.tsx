'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

type TocProps = { content: { title: string; id: string; level: number }[] };

export default function Toc({ content }: TocProps) {
    const [active, setActive] = useState<string>('');
    useEffect(() => {
        const scrollHandler = () => {
            let tempActive = '';
            let minNum = Infinity;
            for (const { id } of content) {
                const element = document.getElementById(id);
                if (!element) break;
                const top = Math.abs(element.getBoundingClientRect().top);
                if (top < minNum) {
                    minNum = top;
                    tempActive = id;
                } else {
                    break;
                }
            }
            setActive(tempActive);
        };
        scrollHandler();
        document.addEventListener('scroll', scrollHandler);
        return () => document.removeEventListener('scroll', scrollHandler);
    }, [content]);

    const jumpId = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const { top } = el.getBoundingClientRect();
        window.scrollTo({ top: top + window.scrollY - 35, behavior: 'smooth' });
    };

    return (
        <ul className="sticky top-[150px] max-h-72 max-w-[200px] scroll-hidden space-y-1 overflow-x-hidden overflow-y-auto text-sm">
            {content.map(link => (
                <li key={link.id} data-id={link.id} className="truncate">
                    <span
                        style={{ paddingLeft: `${(link.level - 2) * 15}px` }}
                        className={cn('cursor-pointer overflow-hidden text-sm hover:font-bold hover:opacity-70', active === link.id ? 'font-bold opacity-70' : 'opacity-40')}
                        onClick={() => jumpId(link.id)}
                    >
                        {link.title}
                    </span>
                </li>
            ))}
        </ul>
    );
}
