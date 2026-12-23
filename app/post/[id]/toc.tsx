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
        <nav aria-label="目录" className="sticky top-37.5">
            <ul className="max-h-72 max-w-50 scrollbar-none space-y-1 overflow-x-hidden overflow-y-auto text-sm">
                {content.map(link => (
                    <li key={link.id} data-id={link.id} className="truncate">
                        <a
                            href={`#${link.id}`}
                            aria-current={active === link.id ? 'true' : undefined}
                            style={{ paddingLeft: `${(link.level - 2) * 15}px` }}
                            className={cn(
                                'block cursor-pointer overflow-hidden text-sm hover:font-bold hover:opacity-70',
                                active === link.id ? 'font-bold opacity-70' : 'opacity-40',
                            )}
                            onClick={event => {
                                event.preventDefault();
                                jumpId(link.id);
                            }}
                        >
                            {link.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
