'use client';

import { useState } from 'react';
import { highlight } from 'sugar-high';
import { lang } from 'sugar-high/lang';

import { cn } from '@/lib/utils';

export default function Code(props) {
    const [status, setStatus] = useState(false);

    if (!props.children || !props.children.props) return null;

    const content = String(props.children.props.children ?? '').replace(/\n$/, '');
    const language = lang(props.children.props.className?.replace(/^language-/, '') ?? '');

    const click = () => {
        navigator.clipboard.writeText(content).then(() => {
            setStatus(true);
            setTimeout(() => setStatus(false), 1500);
        });
    };

    return (
        <pre className="not-prose relative my-3 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800" id="code">
            <button className="absolute top-2 right-2 flex cursor-pointer rounded-xl p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800" onClick={click} aria-label="复制代码">
                <span aria-hidden className={cn('text-lg', !status ? 'i-mingcute-copy-2-line' : 'i-mingcute-check-line bg-green-600')} />
            </button>
            <code
                className={cn('sh-theme sh-theme--vercel block overflow-x-scroll p-5', 'scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700')}
                dangerouslySetInnerHTML={{
                    __html: highlight(content, { lang: language ?? 'plaintext' }),
                }}
            ></code>
        </pre>
    );
}
