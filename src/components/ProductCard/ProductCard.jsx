import React from 'react'
import './style.css'
import { toggleFavourite } from '../../store/slices/productsSlice'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'


const ProductCard = ({product}) => {
    const dispatch = useDispatch();
    const handleFavourite = ()=>{
        dispatch(toggleFavourite());
    }

    const handleAddToCart = (product)=>{
        console.log('Adding to Cart')
        dispatch(addToCart(product))
    }

    return (
    <div className='product-card' key={product.id}>
        <div className="product-image">
            <img src={product.image} alt="" />
        </div>
        <div className="product-name">{product.name}</div>
        <div className="product-description">{product.description}</div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
            <div className="product-price">Rs. {product.price}</div>
            <button className='addToCart' onClick={()=>handleAddToCart(product)}> Add to Cart </button>
        </div>

    </div>
  )
}

export default ProductCard
