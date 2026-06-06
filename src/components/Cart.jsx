import React from 'react'
import { Link } from 'react-router-dom'
import './cart.css'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateQuantity } from '../state/cartSlice'

function Cart() {
  const { items: cartItems, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleNumber = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  return (
    <div className="wrapper">
      <div className="cart-page-container">
        {cartItems.length === 0 ? (
          <div className="emptyCard">
            <h3>Your cart is Empty</h3>
            <button><Link to="/ProductList">Back to Shopping</Link></button>
          </div>
        ) : (
          <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>₹ {item.price.toFixed(1)}</p>
                  <div className="input-text">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleNumber(item.id, parseInt(e.target.value))}
                    />
                    <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <p>Total Price: ₹ {totalPrice.toFixed(1)}</p>
            </div>
            <button className="back-button"><Link to="/ProductList">Back to Shopping</Link></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
