export default function Header({ activeTab, onTabChange, cartCount }) {
  const tabs = [
    { id: 'menu', label: 'Menu' },
    { id: 'cart', label: 'Cart', badge: cartCount },
    { id: 'admin', label: 'Admin' },
  ]

  return (
    <header className="no-print sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-restaurant-600">
            Welcome
          </p>
          <h1 className="text-2xl font-bold text-stone-900">South Spice Restaurant</h1>
        </div>
        <nav className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-restaurant-600 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {tab.label}
              {tab.badge > 0 && (
                <span className="ml-1.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-white/20 px-1.5 text-xs">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
