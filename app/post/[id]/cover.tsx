'use client';

import clsx from 'clsx';
import { useLayoutEffect, useRef, useState } from 'react';

type CoverProps = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    placeholder?: string;
};

export default function Cover({ src, alt, width, height, placeholder }: CoverProps) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(false);

    useLayoutEffect(() => {
        setLoaded(imgRef.current?.complete ?? false);
    }, [src]);

    return (
        <div
            className="relative mb-8 aspect-video overflow-hidden rounded bg-stone-200/75 shadow dark:bg-stone-700/25"
            style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined }}
        >
            {placeholder && (
                <span
                    aria-hidden
                    className={clsx('pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-500', loaded && 'opacity-0 delay-500')}
                    style={{ backgroundImage: `url(${placeholder})` }}
                />
            )}
            <img
                ref={imgRef}
                src={src}
                alt={alt}
                width={width}
                height={height}
                fetchPriority="high"
                className={clsx('absolute inset-0 h-full w-full object-cover transition-opacity duration-500', placeholder && !loaded ? 'opacity-0' : 'opacity-100')}
                onLoad={() => setLoaded(true)}
            />
        </div>
    );
}
