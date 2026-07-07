import React, { useEffect, useEffectEvent, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import ProductCard from '../ProductCard/ProductCard'
import ProductList from '../ProductList/ProductList'
import './style.css'
import { useDispatch } from 'react-redux'
import { setProducts } from '../../store/slices/productsSlice'

const Store = () => {

  const [sampleData, setSampleData] = useState([])    
  const dispatch = useDispatch();

  
    useEffect(()=>{
    fetch("http://localhost:3000/sampleData")
    .then(res=>res.json())
    .then((data)=> dispatch(setProducts(data)))
    .catch((err)=>console.log(err));
    },[]);

  return (
    <>
      <Navbar />

      <main>
        <ProductList />
      </main>
    </>
  )
}

export default Store
