/** The pointer is a vector trace of `/images/brand/Pointer.png`. */
export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <svg viewBox="40 54 926 455" aria-hidden="true">
        <path fill="currentColor" d="M40 54H966V509L703 304H470Z" />
      </svg>
      {children}
    </p>
  );
}
