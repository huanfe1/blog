import FadeImg from '@/components/common/fade-img';

type CoverProps = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    placeholder?: string;
};

export default function Cover({ src, alt, width, height, placeholder }: CoverProps) {
    return (
        <div
            className="relative mb-8 aspect-video overflow-hidden rounded bg-stone-200/75 shadow dark:bg-stone-700/25"
            style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined }}
        >
            <FadeImg
                src={src}
                alt={alt}
                width={width}
                height={height}
                placeholder={placeholder}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
            />
        </div>
    );
}
