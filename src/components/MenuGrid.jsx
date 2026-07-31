import MenuCard from './MenuCard'

export default function MenuGrid({ items, onAdd, toast }) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
        <p className="text-stone-500">No menu items yet. Add items in the Admin panel.</p>
      </div>
    )
  }

  return (
    <div>
      {toast && (
        <div className="mb-4 rounded-xl bg-restaurant-100 px-4 py-3 text-sm font-medium text-restaurant-800">
          {toast} added to cart
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onAdd={onAdd} />
        ))}
      </div>
    </div>
  )
}
