import { createSlice } from "@reduxjs/toolkit";
import { useEffect, useState } from "react";

const initialState = ({
    items:[],
    filteredItems:[],
    selectedCategory: 'all',
    loading:false,
    error:null
})

//PRODUCT DATA INSERTION
// const sampleData =[
//     {
//     id:1,
//     name:"Jordan Trunner LX",
//     description:"Nike Jordan Trunner LX Women's Shoes",
//     category:"Running",
//     price:11895,
//     isFavourite:false,
//     image:"https://i.pinimg.com/736x/86/d9/8f/86d98f2bb61bf8cca3fc0fbad4d082d7.jpg"
// },
// {
//     id:2,
//     name:"Nike Shox TL",
//     description:"Nike Jordan Trunner LX Women's Shoes",
//     category:"Walking",
//     price:15995,
//     isFavourite:false,
//     image:"https://i.pinimg.com/736x/86/d9/8f/86d98f2bb61bf8cca3fc0fbad4d082d7.jpg"
// },
// {
//     id:3,
//     name:"Nike Flex Train",
//     description:"Nike Jordan Trunner LX Women's Shoes",
//     category:"Jogging",
//     price:4796,
//     isFavourite:false,
//     image:"https://i.pinimg.com/736x/86/d9/8f/86d98f2bb61bf8cca3fc0fbad4d082d7.jpg"
// },
// {
//     id:4,
//     name:"Jordan Trunner LX",
//     description:"Nike Jordan Trunner LX Women's Shoes",
//     category:"Running",
//     price:11895,
//     isFavourite:false,
//     image:"https://i.pinimg.com/736x/86/d9/8f/86d98f2bb61bf8cca3fc0fbad4d082d7.jpg"
// }
// ];

// const sampleData = [];

const productsSlice = createSlice({
    name:'products',
    initialState:{
        ...initialState,
        // items:sampleData,
        // filteredItems:sampleData,
    },
    reducers:{
        
        filterByCategory:(state,action)=>{
            console.log("Changing category to",action.payload)
            state.selectedCategory = action.payload;

            if(action.payload==='all'){
                state.filteredItems = state.items;
            }else{
                state.filteredItems = state.items.filter(item => item.category === action.payload)
            }
        },

        addProduct:(state,action)=>{
            console.log("Adding product")
        },

        setLoading:(state,action)=>{
            state.loading = action.payload;
        },

        setError: (state,action)=>{
            state.error = action.payload;
            state.loading = false;
        },
        toggleFavourite: (state,action) =>{
            state.isFavourite = !state.isFavourite;
        },
        setProducts:(state,action)=>{
            console.log('setting items ',action.payload)
            state.filteredItems = action.payload;
            state.items = action.payload;
        }
    }
})

export const {filterByCategory,setError,setLoading,toggleFavourite,setProducts} = productsSlice.actions;

export default productsSlice.reducer;