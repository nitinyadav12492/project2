import React from 'react'
import './HeroSection.css'
const HeroSection = () => {
  return (
    <section className='hero'>
      <h1>World's Largest NoBrokerage Property Site</h1>
      <div className="tabs">
        <button>Buys</button>
        <button>Rent</button>
        <button>Commerical</button>
      </div>
      <div className="search-box">
        <select>
          <option >Gurugram</option>
          <option >Delhi</option>
          <option >Noida</option>
        </select>
        <input type="text" placeholder='Search upto 3 localities or landmarks ' />
        <button className='Search-btn'> Search</button>
      </div>
      <div className='para'>
        <p>continue Last Search</p>
        <p>Laxmi Nagar,Shakarpur,Lalita Park,Delhi</p>
      </div>
        <div className="owner">
          <p>Are you A property Owner?</p>
          <button className='postbtn'>Post Free Property  Ad</button>
        </div>
    </section>
  )
}

export default HeroSection