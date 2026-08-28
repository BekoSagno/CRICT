import { ImgHTMLAttributes } from 'react';

interface CrictLogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'header';
    alt?: string;
}

const sizes = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-5 w-auto',
    xl: 'h-16 w-auto',
    header: 'h-full w-auto max-h-full object-contain object-left',
};

export default function CrictLogo({
    size = 'md',
    className = '',
    alt = 'Logo CRICT',
    ...props
}: CrictLogoProps) {
    return (
        <img
            src="/logo_circt.png?v=20260818"
            alt={alt}
            className={`${sizes[size]} object-contain ${className}`}
            {...props}
        />
    );
}
