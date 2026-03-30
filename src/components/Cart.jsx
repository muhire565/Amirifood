import './cart.css'

function moneyUGX(v) {
  try {
    return `UGX ${Number(v).toLocaleString()}`
  } catch {
    return `UGX ${v}`
  }
}

export default function Cart({
  open,
  setOpen,
  cartItems,
  cartTotal,
  setQty,
  clearCart,
  onProceed,
}) {
  return (
    <>
      <button
        type="button"
        className={`cartBackdrop ${open ? 'cartBackdrop--open' : ''}`}
        onClick={() => setOpen(false)}
        aria-label="Close cart"
      />

      <aside className={`cart ${open ? 'cart--open' : ''}`} aria-label="Cart sidebar">
        <div className="cart__header">
          <div className="cart__title">🛒 Your Cart</div>
          <button type="button" className="cart__close" onClick={() => setOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart__body">
          {cartItems.length === 0 ? (
            <div className="cart__empty">
              <div className="cart__emptyTitle">Your cart is empty</div>
              <div className="cart__emptySub">Add something delicious from our menu.</div>
            </div>
          ) : (
            <div className="cart__items">
              {cartItems.map((it) => (
                <div key={it.id} className="cartItem">
                  <img className="cartItem__img" src={it.img} alt={it.name} />
                  <div className="cartItem__mid">
                    <div className="cartItem__name">{it.name}</div>
                    <div className="cartItem__price">{moneyUGX(it.price)}</div>
                  </div>
                  <div className="cartItem__right">
                    <div className="qty">
                      <button type="button" className="qty__btn" onClick={() => setQty(it.id, it.qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <div className="qty__val" aria-label="Quantity">
                        {it.qty}
                      </div>
                      <button type="button" className="qty__btn" onClick={() => setQty(it.id, it.qty + 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart__footer">
          <div className="cart__totalRow">
            <div className="cart__totalLabel">Total</div>
            <div className="cart__totalVal">{moneyUGX(cartTotal)}</div>
          </div>

          <button
            type="button"
            className="cart__primary"
            onClick={onProceed}
            disabled={cartItems.length === 0}
          >
            🍽️ Proceed to Order
          </button>
          <button
            type="button"
            className="cart__secondary"
            onClick={clearCart}
            disabled={cartItems.length === 0}
          >
            🗑️ Clear Cart
          </button>
        </div>
      </aside>
    </>
  )
}

