import React from 'react'
import './style.css'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'


const Navbar = () => {

    const name = useSelector(state=>state.form.name)
  return (
    <>
    <div id='navbar-page'>
        <div className="navbar-header">
        <ul id='navbar-sign'>
            <li>Help</li>
            <li id='signup'><Link to='/signup'>Sign Up</Link></li>
            <li><Link to='/signup'>Login</Link></li>
        </ul>
        </div>      
        <div className="navbar-main">
            <div className="navbar-logo"><img src="https://i.pinimg.com/736x/f6/aa/0f/f6aa0f9ff612ddc2b1a9cb79a318d65c.jpg" alt="No image available" /></div>
            <div className="navbar-category">
                <ul id="navbar-category">
                    <li>New & Featured</li>
                    <li>Men</li>
                    <li>Women</li>
                    <li>Kids</li>
                    <li>Jordan</li>
                    <li>Sale</li>
                </ul>
            </div>
            <div className="navbar-options">
                <ul id='navbar-options'>
                    <li>Search</li>
                    <li>Favourite</li>
                    <li>Store</li>
                </ul>
            </div>
        </div>      
        <div className="navbar-footer">
            <div id="advertisement-line">Enjoy 10% Off On The Tike App. Use: APP10</div>
            <div id="links"><a title='Download Now' href=""> Download Now </a> <a title='Terms and Conditions' href="">T&Cs</a></div>
        </div>      
    </div>
    </>

  )
}

export default Navbar
