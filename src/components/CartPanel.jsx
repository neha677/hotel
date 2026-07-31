export default function CartPanel({ cartItems, total, onUpdateQuantity, onRemove, onClear, onPrint }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-200 px-5 py-4">
        <h2 className="text-xl font-bold text-stone-900">Bill</h2>
        <p className="text-sm text-stone-500">Items added when you tap the menu</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {cartItems.length === 0 ? (
          <p className="py-8 text-center text-stone-400">Your cart is empty</p>
        ) : (
          <ul className="space-y-3">
            {cartItems.map((item) => (
              <li
                key={item.menuItemId}
                className="rounded-xl border border-stone-100 bg-stone-50 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-stone-900">{item.name}</p>
                    <p className="text-sm text-stone-500">₹{item.price} each</p>
                  </div>
                  <p className="font-semibold text-restaurant-700">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.menuItemId, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-lg font-bold text-stone-700 hover:bg-stone-100"
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>
                    <span className="min-w-[2rem] text-center font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.menuItemId, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-lg font-bold text-stone-700 hover:bg-stone-100"
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.menuItemId)}
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-stone-200 px-5 py-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-lg font-medium text-stone-700">Grand Total</span>
          <span className="text-2xl font-bold text-restaurant-700">₹{total}</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClear}
            disabled={cartItems.length === 0}
            className="flex-1 rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onPrint}
            disabled={cartItems.length === 0}
            className="flex-1 rounded-xl bg-restaurant-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-restaurant-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Print Bill
          </button>
        </div>
      </div>
    </div>
  )
}
