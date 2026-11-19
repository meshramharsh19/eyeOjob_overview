interface FocusBracketsProps {
  className?: string;
  /** Corner arm length in px. */
  size?: number;
  color?: string;
  thickness?: number;
  /** Optional data attribute value so scenes can target this set of brackets. */
  name?: string;
}

/**
 * Four autofocus corners. The site's signature device: wherever EyeOJob "finds"
 * something, it locks focus brackets onto it.
 * Each corner carries data-corner="tl|tr|br|bl" for animation.
 */
export function FocusBrackets({
  className = '',
  size = 14,
  color = '#2563EB',
  thickness = 2,
  name,
}: FocusBracketsProps) {
  const arm = { width: size, height: size, borderColor: color };
  const corner = 'absolute block will-change-transform';
  const w = `${thickness}px`;
  return (
    <span aria-hidden="true" data-brackets={name} className={`pointer-events-none absolute inset-0 ${className}`}>
      <span data-corner="tl" className={`${corner} left-0 top-0 rounded-tl-[4px]`} style={{ ...arm, borderLeftWidth: w, borderTopWidth: w }} />
      <span data-corner="tr" className={`${corner} right-0 top-0 rounded-tr-[4px]`} style={{ ...arm, borderRightWidth: w, borderTopWidth: w }} />
      <span data-corner="br" className={`${corner} bottom-0 right-0 rounded-br-[4px]`} style={{ ...arm, borderRightWidth: w, borderBottomWidth: w }} />
      <span data-corner="bl" className={`${corner} bottom-0 left-0 rounded-bl-[4px]`} style={{ ...arm, borderLeftWidth: w, borderBottomWidth: w }} />
    </span>
  );
}
