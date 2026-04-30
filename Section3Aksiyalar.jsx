import React from 'react'
import { Link } from 'react-router-dom'

export default function Section3Aksiyalar() {
  return (
    <>

<header>
        <div className='header'>
          <h1>Big-Market</h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/cotolog">Cotolog</Link>
            <Link to="/all-collection">All Collection</Link>
            <Link to="/sale">Sale</Link>
            <Link to="/electronics">Electronics</Link >
          </nav>
          <select className='header-select' name="" id="">
            <option className='header-select-option' value="">More</option>
          </select>
          <div className='header-akk'>
            <a href="/Regsitatsiya"><button className='header-akk-btn'> <img className='header-akk-icon' src="./header-icon.png" alt="" />Moy Account</button></a>
            <a href="/cart"><button className='header-akk-savat-btn'><img className='header-karzinka' src="./header-karzinka.png" alt="" />Crat</button></a>
          </div>
        </div>
      </header>
          </>
  )
}
