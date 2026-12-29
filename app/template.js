// Opacity-only fade on route change: a transform here would break ScrollTrigger pinning (fixed-position children).
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
