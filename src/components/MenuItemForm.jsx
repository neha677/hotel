import { useEffect, useState } from 'react'
import { PLACEHOLDER_IMAGE } from '../data/seedMenu'

const emptyForm = { name: '', price: '', imageUrl: '' }

export default function MenuItemForm({ initialValues, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name,
        price: String(initialValues.price),
        imageUrl: initialValues.imageUrl,
      })
    } else {
      setForm(emptyForm)
    }
  }, [initialValues])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.price) return
    onSubmit({
      name: form.name.trim(),
      price: Number(form.price),
      imageUrl: form.imageUrl.trim() || PLACEHOLDER_IMAGE,
    })
    if (!initialValues) {
      setForm(emptyForm)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">
        {initialValues ? 'Edit Menu Item' : 'Add Menu Item'}
      </h3>
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-stone-700">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-restaurant-500 focus:ring-2 focus:ring-restaurant-100"
          placeholder="e.g. Idly"
        />
      </div>
      <div>
        <label htmlFor="price" className="mb-1 block text-sm font-medium text-stone-700">
          Price (₹)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="1"
          value={form.price}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-restaurant-500 focus:ring-2 focus:ring-restaurant-100"
          placeholder="40"
        />
      </div>
      <div>
        <label htmlFor="imageUrl" className="mb-1 block text-sm font-medium text-stone-700">
          Image URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          value={form.imageUrl}
          onChange={handleChange}
          className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-restaurant-500 focus:ring-2 focus:ring-restaurant-100"
          placeholder="https://..."
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-xl bg-restaurant-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-restaurant-700"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
