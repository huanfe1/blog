import { config } from '@/blog.config';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Markdown from '@/components/markdown';
import { getContentImages, getPage } from '@/lib/data';

export const metadata: Metadata = {
    title: config.title,
    alternates: {
        canonical: '/',
    },
};

const codeBlock = `
\`\`\`tsx
<pre className="not-prose relative my-3 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800" id="code">
    <button className="absolute top-2 right-2 flex rounded-xl p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800" onClick={click} aria-label="复制代码">
        <span aria-hidden className={clsx('text-lg', !status ? 'i-mingcute-copy-2-line' : 'i-mingcute-check-line bg-green-600')} />
    </button>
    <code
        className="sh-theme sh-theme--vercel block overflow-x-auto p-4"
        dangerouslySetInnerHTML={{
            __html: highlight(content, { lang: language ?? 'plaintext' }),
        }}
    ></code>
</pre>
\`\`\`
`;

export default async function Home() {
    const page = await getPage('me');
    if (!page) notFound();
    const images = await getContentImages(page.content);
    return (
        <Markdown className="prose-p:my-2" images={images}>
            {page.content + codeBlock}
        </Markdown>
    );
}
