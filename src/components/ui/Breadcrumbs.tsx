import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  path?: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="mb-12 flex items-center gap-2 font-label-md text-[#848484]">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && <ChevronRight size={12} />}
          {item.path ? (
            <Link to={item.path} className="hover:text-black">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1a1c1c]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
