import { useCallback, useState } from 'react'
import AdminPanel from './components/AdminPanel'
import CartPanel from './components/CartPanel'
import Header from './components/Header'
import MenuGrid from './components/MenuGrid'
import { useCart } from './hooks/useCart'
import { useMenu } from './hooks/useMenu'

function PrintBill({ cartItems, total }) {
  return (
    <div className="print-only hidden p-8">
      <h1 className="mb-2 text-2xl font-bold">South Spice Restaurant</h1>
      <p className="mb-6 text-sm text-stone-600">{new Date().toLocaleString()}</p>
      <table className="mb-6 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2">Item</th>
            <th className="py-2">Qty</th>
            <th className="py-2">Price</th>
            <th className="py-2">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.menuItemId} className="border-b border-stone-100">
              <td className="py-2">{item.name}</td>
              <td className="py-2">{item.quantity}</td>
              <td className="py-2">₹{item.price}</td>
              <td className="py-2">₹{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-right text-xl font-bold">Total: ₹{total}</p>
      <p className="mt-8 text-center text-sm text-stone-500">Thank you for dining with us!</p>
    </div>
  )
}

export default function App() {
  const { items, addItem, updateItem, deleteItem, resetToSeed } = useMenu()
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    total,
    itemCount,
  } = useCart()

  const [activeTab, setActiveTab] = useState('menu')
  const [toast, setToast] = useState('')

  const handleAddToCart = useCallback(
    (item) => {
      addToCart(item)
      setToast(item.name)
      window.setTimeout(() => setToast(''), 2000)
    },
    [addToCart],
  )

  function handlePrint() {
    window.print()
  }

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} cartCount={itemCount} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'menu' && (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-stone-900">Our Menu</h2>
                <p className="text-stone-500">Tap any item to add it to your bill</p>
              </div>
              <MenuGrid items={items} onAdd={handleAddToCart} toast={toast} />
            </section>
            <aside className="no-print hidden lg:block">
              <div className="sticky top-24">
                <CartPanel
                  cartItems={cartItems}
                  total={total}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                  onClear={clearCart}
                  onPrint={handlePrint}
                />
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'cart' && (
          <section className="mx-auto max-w-lg">
            <CartPanel
              cartItems={cartItems}
              total={total}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onClear={clearCart}
              onPrint={handlePrint}
            />
          </section>
        )}

        {activeTab === 'admin' && (
          <AdminPanel
            items={items}
            onAdd={addItem}
            onUpdate={updateItem}
            onDelete={deleteItem}
            onReset={resetToSeed}
          />
        )}
      </main>
      <PrintBill cartItems={cartItems} total={total} />
    </>
  )
}
