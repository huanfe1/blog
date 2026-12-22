'use client';

import clsx from 'clsx';
import { type ImgHTMLAttributes, type Ref, useLayoutEffect, useRef, useState } from 'react';

type FadeImgProps = ImgHTMLAttributes<HTMLImageElement> & {
    placeholder?: string;
    ref?: Ref<HTMLImageElement>;
};

export default function FadeImg({ placeholder, className, onLoad, alt, ref, ...props }: FadeImgProps) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(false);

    useLayoutEffect(() => {
        setLoaded(imgRef.current?.complete ?? false);
    }, [props.src]);

    const fade = placeholder && 'transition-opacity duration-500';
    const hidden = placeholder && !loaded && 'opacity-0';

    return (
        <>
            {placeholder && (
                <span aria-hidden className={clsx('pointer-events-none absolute inset-0 overflow-hidden', fade, loaded && 'opacity-0 delay-500')}>
                    <span className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${placeholder})` }} />
                </span>
            )}
            <span className={clsx(fade, hidden)}>
                <img
                    {...props}
                    alt={alt ?? ''}
                    ref={node => {
                        imgRef.current = node;
                        if (typeof ref === 'function') ref(node);
                        else if (ref) ref.current = node;
                    }}
                    className={className}
                    onLoad={event => {
                        setLoaded(true);
                        onLoad?.(event);
                    }}
                />
            </span>
        </>
    );
}
