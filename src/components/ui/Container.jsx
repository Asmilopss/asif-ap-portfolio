/**
 * Standard horizontal page container matching the 1200px architectural grid.
 */
export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
