import { PLACEHOLDER_IMAGE } from '../data/seedMenu'

export default function MenuCard({ item, onAdd }) {
  return (
    <button
      type="button"
      onClick={() => onAdd(item)}
      className="group w-full overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-restaurant-500 hover:shadow-lg active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMAGE
          }}
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-restaurant-600 px-3 py-1 text-sm font-semibold text-white shadow">
          ₹{item.price}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-stone-900">{item.name}</h3>
        <p className="mt-1 text-sm text-stone-500">Tap to add to bill</p>
      </div>
    </button>
  )
}
