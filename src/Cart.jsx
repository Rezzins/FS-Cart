export default function Cart({ cart, increase, decrease }) {
  return (
    <aside className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-quantity">
                Quantity: {item.quantity}
              </span>
              <button
                className="increase-btn"
                onClick={() => increase(item.id)}
              >
                +
              </button>
              <button
                className="decrease-btn"
                onClick={() => decrease(item.id)}
              >
                -
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
