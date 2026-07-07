import React, { useState } from 'react'
import './style.css'
import { useDispatch, useSelector } from 'react-redux'
import { setAge, setAgreeToTerms, setCountry, setEmail, setName, setPassword, setSubmit } from '../../store/slices/formSlice'
import { Link } from 'react-router-dom'

const Form = () => {
    const [formData, setformData] = useState({
        name:"",
        email:"",
        age:"",
        country:"",
        bio:"",
        password:"",
        confirmpassword:"",
        agreeToTerms:false,
    })

    const [error, seterror] = useState({
        name:false,
        email:false,
        age:false,
        country:false,
        password:false,
        confirmpassword:false,
        agreeToTerms:false
    })

    const name = useSelector(state=> state.form.name);
    const email = useSelector(state=> state.form.email);
    const age = useSelector(state=> state.form.age);
    const country  = useSelector(state=> state.form.country);
    const password  = useSelector(state=> state.form.password);
    const agreeToTerms = useSelector(state=> state.form.agreeToTerms)
    const isSubmitted = useSelector(state=>state.form.isSubmitted)

    const dispatch = useDispatch();
    
    const handleSubmitForm = ()=>{
        console.log('setting form...');
        dispatch(setName(name));
        dispatch(setEmail(email));
        dispatch(setAge(age));
        dispatch(setCountry(country));
        dispatch(setPassword(password));
        dispatch(setAgreeToTerms(agreeToTerms));
    }

    const handleInputChange = (e)=>{
        const{name,value} = e.target;
        setformData(prevdata=>({
            ...prevdata,
            [name]:value
        }))
    }

    const validateEmail = (email)=>{

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailRegex.test(email)){
        seterror(preverror=>({
            ...preverror,
            email:false
        }))
    }else{
        seterror(preverror=>({
            ...preverror,
            email:true
        }))
    }
    }

    const validatePassword = (password)=>{
        const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if(passRegex.test(password)){
            seterror(preverror=>({
                ...preverror,
                password:false
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                password:true
            }))
        }
    }

    const handleAgreementClick = (e)=>{
        const {name,checked} = e.target
        setformData(prevdata=>({
            ...prevdata,
            [name]:checked
        }))

    }   

    const handleSubmitClick = (event)=>{
        event.preventDefault();
        if(!formData.name.trim()){
            seterror(preverror=>({
                ...preverror,
                name:true
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                name:false
            }))
        }

        validateEmail(formData.email)

        validatePassword(formData.password)

         if(formData.confirmpassword!=formData.password || !formData.confirmpassword.trim()){
            seterror(preverror=>({
                ...preverror,
                confirmpassword:true
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                confirmpassword:false
            }))
        }

        if(!formData.country.trim()){
            seterror(preverror=>({
                ...preverror,
                country:true
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                country:false
            }))
        }

        if(formData.age<=0 || !formData.age.trim()){
            seterror(preverror=>({
                ...preverror,
                age:true
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                age:false
            }))
        }

        if(!formData.agreeToTerms){
            seterror(preverror=>({
                ...preverror,
                agreeToTerms:true
            }))
        }else{
            seterror(preverror=>({
                ...preverror,
                agreeToTerms:false
            }))
        }

        if(error.name==false && error.agreeToTerms==false && error.email==false && error.password==false && error.country==false && error.age==false){
            handleSubmitForm();
            dispatch(setSubmit());
        }
    }


  return (
    <>
    <main>
        <div id="form-header">
        <div id="form-title">Welcome to Tike Store</div>
        <div id="form-subtitle">Authenticate to Login</div>
    </div>
    
   <div className="form-page">
    <div id="form-caption">Enter Your Details</div>
     <form>
    <label htmlFor="name">Name</label>
    <input className={formData.name.length?"name-field":"invalid-field"} type="text" name='name' value={formData.name} maxLength={20} autoComplete='false' onChange={(e)=>handleInputChange(e)} placeholder='Enter Your Name...'/>
    {error.name && <p className='error'>* Name is Required</p>}
    <label htmlFor="email">Email</label>
    <input type="text" name='email' value={formData.email} autoComplete='false' onChange={(e)=>handleInputChange(e)} placeholder='Enter Your Email...'/>
    {error.email && <p className='error'>* Enter a valid Email ID</p>}
    <label htmlFor="age">Age</label>
    <input type="text" name='age' value={formData.age} maxLength={2} autoComplete='false' onChange={(e)=>handleInputChange(e)} placeholder='Enter Your Age...'/>
    {error.age && <p className='error'>* Not a valid age</p>}
    <label htmlFor="country">Country</label>
    <select name="country" id="country" onChange={(e)=>handleInputChange(e)}>
        <option value="">Select a Country</option>
        <option value="india">India</option>
        <option value="us">US</option>
        <option value="canada">Canada</option>
        <option value="japan">Japan</option>
        <option value="russia">Russia</option>
    </select>
    {error.country && <p className='error'>* Choose a country</p>}
    <label htmlFor="password">Password</label>
    <input type="password" minLength={8} placeholder='Password here...' name='password' value={formData.password} onChange={(e)=>handleInputChange(e)}/>
    {error.password && <p className='error'>* Invalid Password</p> }
    <label htmlFor="password">Confirm Password</label>
    <input type="password" minLength={8} placeholder='Confirm Password here...' name='confirmpassword' value={formData.confirmpassword} onChange={(e)=>handleInputChange(e)}/>
    {error.confirmpassword && <p className='error'>* Password does not match</p>}
    <label className='checkbox' htmlFor="agreeToTerms"> <input type="checkbox" name='agreeToTerms' value={formData.agreeToTerms} onClick={(e)=>handleAgreementClick(e)} /> Agree to <a href="">Terms and Conditions</a></label>
    {error.agreeToTerms && <p className='error'>* Accept the terms and conditions</p>}
    <Link to='/'>
    <button className='submit-button' onClick={handleSubmitClick}>Submit Info</button>
    <p className='leave'>Leave</p>
    </Link>
    </form>
   </div>
    </main>
    </>
  )
}

export default Form
