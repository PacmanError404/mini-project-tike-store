import React, { useEffect } from 'react'
import Form from './components/Form/Form'
import Store from './components/Store/Store'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import ErrorPage from './pages/Error/ErrorPage'
import { setProducts } from './store/slices/productsSlice'

const App = () => {


  const dispatch = useDispatch();
  
  useEffect(()=>{
    const fetchProducts = async ()=>{
      try{
        const response = await fetch("http://localhost:3000/sampleData");
        const res = await response.json();
        dispatch(setProducts(res));
        console.log(res);
      } catch (err){
        console.log(err);
      }
    };

  },[]);
  return (
    <div className='AppStore'>      
      <Routes>
        <Route path='/' element={<Store />}/>
        <Route path='/signup' element={<Form/>}/>
        <Route path='*' element={<ErrorPage/>}/>
      </Routes>
      
    </div>
  )
}

export default App
