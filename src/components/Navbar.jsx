import React from 'react'
import './Navbar.css'
export const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='container'>
        <div>
          <h1>NOBROKER</h1>
        </div>
        <div className='nav-links'>
          <button className='pay-rent'>Pay Rent</button>
          <button className='property'>For Property Owners</button>
          <button className='sign'><a href="#">Sign up</a></button>
          <button className='login'><a href="">Login</a></button>
        </div>

      </div>
    </div>
  )
}
