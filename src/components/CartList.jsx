import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeItem, clearItem } from "../redux/Slice"
import { useNavigate } from 'react-router-dom';

export default function CartList() {

    const dispatch = useDispatch();
    const navigate = useNavigate()
    const cartProduct = useSelector((state) => state.cart.items)
    const [cartItems, setCartItems] = useState(cartProduct)

    const quantityHandler = (id, q) => {
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1
        const productItem = cartProduct.map((item) => {
            return item.id === id ? { ...item, quantity } : item
        });
        setCartItems(productItem)
    }

    const checkOutHandler = () => {
        localStorage.clear();
        dispatch(clearItem())
        navigate("/")
    }

    useEffect(
        () => {
            setCartItems(cartProduct)
        }, [cartProduct]
    )

    return (
        <div className="cart-page">
            <div className="cart-header">
                <h2>Shopping Bag</h2>
                <span>{cartItems.length} Items</span>
            </div>

            <div className="cart-products">
                {cartItems.map((item) => (
                    <div className="cart-card" key={item.id}>
                        <div className="cart-image">
                            <img src={item.thumbnail} alt={item.title} />
                        </div>

                        <div className="cart-info">
                            <h3>{item.title}</h3>
                            <p className='cart-description'>{item.description}</p>
                            <div className="quantity-box">
                                <label>Quantity</label>

                                <input
                                    type="number"
                                    min="1"
                                    onChange={(e) =>
                                        quantityHandler(item.id, e.target.value)
                                    }
                                    value={item.quantity || 1}
                                />
                            </div>
                            <p className="cart-price">₹{(item.quantity > 1 ? item.price * item.quantity : item.price).toFixed(2)}</p>
                            <button onClick={() => dispatch(removeItem(item))} className="remove-btn">
                                Remove Item
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-total">
                <div className="total-content">
                    <span>Total Amount</span>
                    <h2>
                        ₹{(cartItems.reduce((sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price, 0)).toFixed(2)}
                    </h2>
                </div>

                <button className="checkout-btn" onClick={checkOutHandler}>
                    Proceed To Checkout
                </button>
            </div>
        </div>
    )
}
