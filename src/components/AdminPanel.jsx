import { useState } from 'react'
import { PLACEHOLDER_IMAGE } from '../data/seedMenu'
import MenuItemForm from './MenuItemForm'

export default function AdminPanel({ items, onAdd, onUpdate, onDelete, onReset }) {
  const [editingItem, setEditingItem] = useState(null)

  function handleAdd(item) {
    onAdd(item)
  }

  function handleUpdate(item) {
    onUpdate(editingItem.id, item)
    setEditingItem(null)
  }

  function handleDelete(id, name) {
    if (window.confirm(`Delete "${name}" from the menu?`)) {
      onDelete(id)
      if (editingItem?.id === id) {
        setEditingItem(null)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-stone-900">Admin — Menu CRUD</h2>
          <p className="text-sm text-stone-500">Create, read, update, and delete menu items</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset menu to default items?')) {
              onReset()
              setEditingItem(null)
            }
          }}
          className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          Reset to Default
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <MenuItemForm
          key={editingItem ? editingItem.id : 'new'}
          initialValues={editingItem}
          onSubmit={editingItem ? handleUpdate : handleAdd}
          onCancel={editingItem ? () => setEditingItem(null) : null}
          submitLabel={editingItem ? 'Update Item' : 'Add Item'}
        />

        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <h3 className="mb-4 text-lg font-semibold text-stone-900">All Menu Items</h3>
          {items.length === 0 ? (
            <p className="text-stone-500">No items in menu.</p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-stone-100 bg-stone-50 p-3"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-14 w-14 rounded-lg object-cover"
                    onError={(e) => {
                      e.currentTarget.src = PLACEHOLDER_IMAGE
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-stone-900">{item.name}</p>
                    <p className="text-sm text-stone-500">₹{item.price}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingItem(item)}
                      className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-white"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.name)}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
