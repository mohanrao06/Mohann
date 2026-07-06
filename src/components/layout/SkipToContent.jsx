/**
 * Skip link — hidden until focused. Allows keyboard users to jump to main content.
 */
export default function SkipToContent() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-bg-card focus:px-3 focus:py-2 focus:text-sm focus:text-text focus:shadow-elevated"
    >
      Skip to content
    </a>
  );
}
