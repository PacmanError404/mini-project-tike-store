import React, { use, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { filterByCategory, toggleFavourite } from '../../store/slices/productsSlice'
import ProductCard from '../ProductCard/ProductCard'
import './style.css'
import Cart from '../Cart/Cart'
import { toggleCart } from '../../store/slices/cartSlice'


const ProductList = () => {
    const [panel, setpanel] = useState(true)
    const [cartView, setcartView] = useState(false)
    const [search, setsearch] = useState('')
    const products = useSelector(state => state.products.filteredItems)
    const selectedCategory = useSelector(state => state.products.selectedCategory)
    const loading = useSelector(state => state.products.loading)
    const error = useSelector(state => state.products.error)
    const itemCount = useSelector(state=>state.cart.itemCount)
    

    const isOpen = useSelector(state=>state.cart.isOpen)
    
        const handleToggleCart = () =>{
        console.log('toggling...')
        setcartView(!cartView);
    }

    const dispatch = useDispatch();

    const filteredProducts = products.filter((product) =>
    product.category.toLowerCase().includes(search.toLowerCase()) ||
    product.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleFilterByCategory = (category)=>{
      console.log("Filtering by category...",category)
      dispatch(filterByCategory(category))
    }

    const handleCategory = ()=>{
      console.log('Toggling category view')
      setpanel(!panel)
    }
    

  return (
    <>
      <div id='sort-page'>
      <div className="shoes-count">Women Shoes ({products.length})</div>
      <div className="sort-buttons">
        <ul id='sort-buttons'>
            <li><button id='toggleFilter' onClick={handleCategory}>{panel?"Hide Filter":"Show Filter"} </button></li>
            <li>Sort By</li>
            <li><button className='toggleCart' onClick={handleToggleCart}>{cartView?<p>Hide Cart({itemCount})</p>:<p>Show Cart({itemCount})</p>}</button></li>
        </ul>
      </div>
    </div>

    <div className='product-showcase'>
      
    {panel && <div className="filter-by-category">
      <input className='category-input' type="text" name='category' id='category' placeholder='Search by Category Or Name...' value={search} onChange={(e)=>setsearch(e.target.value)} />
      <button value='all' onClick={(e)=>handleFilterByCategory(e.target.value)}>All</button>
    <button value='Running' onClick={(e)=>handleFilterByCategory(e.target.value)}>Running</button>
    <button value='Walking' onClick={(e)=>handleFilterByCategory(e.target.value)}>Sandals</button>
    <button value='Jordan' onClick={(e)=>handleFilterByCategory(e.target.value)}>Jordan</button>
    <button value='Lifestyle' onClick={(e)=>handleFilterByCategory(e.target.value)}>Lifestyle</button>
    <button value='Training' onClick={(e)=>handleFilterByCategory(e.target.value)}>Training and Gym</button>
    <button value='Basketball' onClick={(e)=>handleFilterByCategory(e.target.value)}>Basketball</button>
    </div>}

    <div className='product-display'>
      {filteredProducts.length===0?<div className="failure">
        <p>No Product Exists in that range...</p>
      </div>:filteredProducts.map((product) => (
      <ProductCard key={product.id} product={product} />
      ))}

      {/* {products.length===0?(
        <div className='failure'>
            <p>No Product Matches Your Category</p>
            <p>Try Something else...</p>
        </div>
      ):(
        products.map(product=>(
            <ProductCard product={product}/>
        ))
      )} */}
    </div>
    </div>
    
    {cartView && (
      <Cart />
    )}
    </>
  )

}

export default ProductList
