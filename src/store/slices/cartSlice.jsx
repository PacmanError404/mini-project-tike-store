import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items:[],
    total:0,
    itemCount:0,
    isOpen:false,
    price:0,
};

const cartSlice = createSlice({
    name:'cart',
    initialState:{
        ...initialState,
    },
    reducers:{
        addToCart:(state,action)=>{
            console.log("Adding to cart...",action.payload)
            const product = action.payload;
            
            const existingItem = state.items.find(item=> item.id === product.id)
            if(existingItem){
                existingItem.quantity += 1;
                existingItem.totalPrice = existingItem.quantity * existingItem.price;
            }else{
                state.items.push({
                    ...state.items,
                    id:product.id,
                    name:product.name,
                    price:product.price,
                    image:product.image,
                    category:product.category,
                    quantity:1,
                    totalPrice:product.price
                });

                
            }

            state.price += product.price;
            cartSlice.caseReducers.calculateTotals(state);
        },

        removeFromCart:(state,action)=>{
            console.log("Removing from cart...")
            const productId = action.payload;
            const removeProduct = state.items.find(item=>item.id===productId);

            state.items = state.items.filter((item)=> item.id !== productId)
            state.price -= removeProduct.price * removeProduct.quantity;
            cartSlice.caseReducers.calculateTotals(state);
        },

        clearCart:(state,action)=>{
            state.items = [];
            state.itemCount = 0;
            state.total = 0;
            state.price = 0;
        },

        toggleCart:(state,action)=>{
            state.isOpen = !state.isOpen
        },
        
        calculateTotals: (state,action)=>{
            state.itemCount = state.items.reduce((total,item)=>total+item.quantity,0)
            state.total = state.items.reduce((total,item)=>total+item.quantity,0)
        }
    }
})

export const {addToCart,removeFromCart,clearCart,toggleCart} = cartSlice.actions;

export default cartSlice.reducer