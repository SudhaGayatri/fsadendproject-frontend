export default function Sidebar({ links, activeLink }) {
  return (
    <aside className="w-64 bg-white shadow-md rounded-xl p-4 h-fit">
      <nav className="space-y-1">
        {links.map(({ to, label, icon }) => (
          <a
            key={to}
            href={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeLink === to
                ? 'bg-handloom-saffron text-white'
                : 'text-gray-700 hover:bg-orange-50 hover:text-handloom-saffron'
            }`}
          >
            <span>{icon}</span>
            {label}
          </a>
        ))}
      </nav>
    </aside>
  )
}
