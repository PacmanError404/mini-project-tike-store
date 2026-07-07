import React from 'react'
import './style.css'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, removeFromCart, toggleCart } from '../../store/slices/cartSlice'
import { Link } from 'react-router-dom'

const Cart = () => {
    const items = useSelector(state=>state.cart.items)
    const total = useSelector(state=>state.cart.total)
    const itemCount = useSelector(state=>state.cart.itemCount)
    const isOpen = useSelector(state=>state.cart.isOpen)
    const price = useSelector(state=> state.cart.price)

    const dispatch = useDispatch();
  return (
    <>
    <div className='cart-panel'>
        <h1>Welcome to the Tike Cart!</h1>
        <h3>List of Products you have selected!</h3>
        <div className="cart-start">
          <h4>Cart ({items.length})</h4>
          <button className='clearCart' onClick={()=>dispatch(clearCart())}>Clear Cart</button>
        </div>
      {items.length===0?(
        <p>No Product has been added to the Cart yet...</p>
      ):(
        items.map(item=>(
            <div className="item-holder">
                <div className="item-img">
                  <img className='cart-img' src={item.image} alt="Pic Not Available" />
                </div>
                <div className="item-features">
                <div className="item-name" key={item.id}>{item.name}</div>
                <div className="item-category">Category: {item.category}</div>
                <div className="item-price">Rs.{item.price}</div>
                </div>
                <div className="item-add-remove">
                  <div className="item-quantity">Qty: {item.quantity}</div>
                  <button className='item-remove' onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>
                </div>
                <div className="total-price">
                  <div className="item-total">Rs.{item.totalPrice}</div>
                  <div className="checkout">
                  </div>
                </div>
            </div>
        ))
      )}

    <div className='cart-end'>
        <h3 className='cart-price'>Total Price of Cart: Rs.{price}</h3>
        <button className='checkout-button'> <Link to='/checkout'>Checkout</Link></button> 
      </div>
      
    </div>

    
      </>
  )
}

export default Cart
