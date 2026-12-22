'use client';

import clsx from 'clsx';
import type { Dispatch, ImgHTMLAttributes, RefObject, SetStateAction } from 'react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import FadeImg from '@/components/common/fade-img';

type Origin = {
    top: number;
    left: number;
    width: number;
    height: number;
};

type ImgProps = {
    props: ImgHTMLAttributes<HTMLImageElement>;
    setStatus: Dispatch<SetStateAction<boolean>>;
    imgRef: RefObject<HTMLImageElement>;
    origin: Origin;
};

function Mask({ props, setStatus, imgRef, origin }: ImgProps) {
    const duration = 300;
    const { top, left, width, height } = origin;

    const [opacity, setOpacity] = useState(0);
    const [transform, setTransform] = useState('');

    const calcTransfrom = () => {
        window.requestAnimationFrame(() => {
            setOpacity(0.7);
            setTransform(calcFitScale(imgRef.current));
        });
    };

    useEffect(() => calcTransfrom(), []);

    const close = () => {
        window.requestAnimationFrame(() => {
            setOpacity(0);
            setTransform('');
            setTimeout(() => setStatus(false), duration);
        });
    };

    // 绑定滚动跟窗口尺寸变化事件
    useEffect(() => {
        window.addEventListener('scroll', close);
        window.addEventListener('resize', calcTransfrom);
        return () => {
            window.removeEventListener('scroll', close);
            window.removeEventListener('resize', calcTransfrom);
        };
    }, []);

    return createPortal(
        <div onClick={close} className="cursor-zoom-out">
            <div
                className="fixed inset-0 z-30 bg-black transition-opacity"
                style={{
                    opacity,
                    transitionDuration: `${duration}ms`,
                }}
            />
            <img
                alt={props.alt || 'image'}
                src={props.src}
                className="absolute z-30 rounded-sm transition-transform"
                style={{
                    transitionDuration: `${duration}ms`,
                    top: top + window.scrollY,
                    left: left + window.scrollX,
                    width,
                    height,
                    transform,
                }}
            />
        </div>,
        document.body,
    );
}

type BlogImgProps = ImgHTMLAttributes<HTMLImageElement> & {
    placeholder?: string;
};

function toPositiveNumber(value: ImgHTMLAttributes<HTMLImageElement>['width']) {
    const number = typeof value === 'number' ? value : typeof value === 'string' ? Number.parseInt(value, 10) : Number.NaN;
    return Number.isFinite(number) && number > 0 ? number : undefined;
}

export default function Img({ placeholder, style, width, height, className, alt, ...props }: BlogImgProps) {
    const [status, setStatus] = useState(false);
    const [origin, setOrigin] = useState<Origin | null>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const numericWidth = toPositiveNumber(width);
    const numericHeight = toPositiveNumber(height);

    return (
        <>
            <span className={clsx('relative mx-auto my-[2em] block w-fit max-w-full overflow-hidden rounded-sm shadow-sm', status && 'invisible')}>
                <FadeImg
                    {...props}
                    alt={alt || 'image'}
                    ref={imgRef}
                    width={numericWidth}
                    height={numericHeight}
                    placeholder={placeholder}
                    className={clsx('relative h-auto max-w-full', !status && 'cursor-zoom-in', className)}
                    style={{
                        ...style,
                        aspectRatio: numericWidth && numericHeight ? `${numericWidth} / ${numericHeight}` : undefined,
                    }}
                    onClick={() => {
                        const rect = imgRef.current?.getBoundingClientRect();
                        if (!rect) return;
                        setOrigin({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
                        setStatus(true);
                    }}
                    loading="lazy"
                />
            </span>
            {status && origin && <Mask props={{ ...props, alt, src: props.src }} setStatus={setStatus} imgRef={imgRef as RefObject<HTMLImageElement>} origin={origin} />}
        </>
    );
}

/**
 * 计算图片缩放比例
 */
function calcFitScale(imgRef: HTMLImageElement) {
    const margin = 20;
    const { top, left, width, height } = imgRef.getBoundingClientRect();
    const { naturalWidth, naturalHeight } = imgRef;
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const scaleX = Math.min(Math.max(width, naturalWidth), viewportWidth) / width;
    const scaleY = Math.min(Math.max(height, naturalHeight), viewportHeight) / height;
    const scale = Math.min(scaleX, scaleY) - margin / Math.min(width, height) + 0.002;
    const translateX = ((viewportWidth - width) / 2 - left) / scale;
    const translateY = ((viewportHeight - height) / 2 - top) / scale;
    return `scale(${scale}) translate3d(${translateX}px, ${translateY}px, 0)`;
}
