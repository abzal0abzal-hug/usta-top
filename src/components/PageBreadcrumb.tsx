import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export function PageBreadcrumb({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 pt-6 mb-2">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-soft hover:border-primary/40 hover:text-ink transition-colors"
      >
        <ArrowLeft size={15} />
        На главную
      </Link>
      <span className="text-line">/</span>
      <span className="inline-flex items-center gap-1.5 text-sm text-ink-faint">
        <Home size={13} />
        {title}
      </span>
    </div>
  );
}
