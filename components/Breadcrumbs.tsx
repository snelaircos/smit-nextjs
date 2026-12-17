import Link from "next/link";

type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-2">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-blue-200">
        <li>
          <Link href="/" className="py-1 hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
            Home
          </Link>
        </li>
        {items.map((crumb, i) => (
          <li key={i} className="flex items-center gap-2 min-w-0 wrap-anywhere">
            <svg className="w-3 h-3 shrink-0 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            {crumb.href ? (
              <Link href={crumb.href} className="py-1 hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-white font-medium" aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
