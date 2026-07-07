import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name:'',
    email:'',
    age:'',
    country:'',
    password:'',
    agreeToTerms:false,
    isSubmitted:false,
}

const formSlices = createSlice({
    name:'form',
    initialState:{
        ...initialState,
    },
    reducers:{
        setName: (state,action) =>{
            console.log('setting name: ')
            state.name = action.payload;
        },

        setEmail: (state,action) =>{
            console.log('setting email')
            state.email = action.payload;
        },
        setAge: (state,action) =>{
            console.log('setting age')
            state.age = action.payload;
        },
        setCountry: (state,action) =>{
            console.log('setting country')
            state.country = action.payload;
        },
        setPassword: (state,action) =>{
            console.log('setting password')
            state.password = action.payload;
        },
        setAgreeToTerms: (state,action) =>{
            console.log('setting agreetoterms')
            state.agreeToTerms = action.payload;
        },
        setSubmit:(state,action)=>{
            console.log('setting submission...')
            state.isSubmitted = true;
        }

    }
})

export const {setName,setAge,setAgreeToTerms,setCountry,setEmail,setPassword,setSubmit} = formSlices.actions;

export default formSlices.reducer;