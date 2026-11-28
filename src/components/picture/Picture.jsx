const Picture = ({ src, alt, className }) => {
    const base = src.replace(/\.(png|jpe?g)$/i, "");

    return (
        <picture>
            <source srcSet={`${base}.avif`} type="image/avif" />
            <source srcSet={`${base}.webp`} type="image/webp" />
            <img className={className} src={src} alt={alt} loading="lazy" />
        </picture>
    );
};

export default Picture;