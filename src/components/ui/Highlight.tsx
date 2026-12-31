type HighlightProps = {
  children: React.ReactNode;
  className?: string;
  /** Let long phrases wrap — each line gets its own marker stroke. */
  wrap?: boolean;
};

export function Highlight({ children, className, wrap = false }: HighlightProps) {
  if (wrap) {
    return <span className={`highlight-wrap ${className ?? ""}`}>{children}</span>;
  }

  return (
    <span className={`relative inline-block whitespace-nowrap ${className ?? ""}`}>
      <img
        src="https://res.cloudinary.com/du0witbcr/image/upload/v1783636118/highlight_nxamkz.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-[-4%] bottom-[-0.15em] -z-10 h-[0.5em] w-[108%] object-fill"
      />
      <span className="relative">{children}</span>
    </span>
  );
}
