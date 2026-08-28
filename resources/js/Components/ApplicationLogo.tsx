import { ImgHTMLAttributes } from 'react';

/** Logo officiel CRICT (remplace l'ancien SVG Laravel) */
export default function ApplicationLogo({
    className = '',
    ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/logo_circt.png?v=20260818"
            alt="Logo CRICT"
            className={`object-contain ${className}`}
            {...props}
        />
    );
}
