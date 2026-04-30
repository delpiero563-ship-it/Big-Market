import React from 'react'

export default function Reg({ user }) {
  return (
    <>
      <header>
              <div className='header'>
                <h1>Big-Market</h1>
                <nav>
                  <a href="/">Home</a>
                  <a href="/cotolog">Cotolog</a>
                  <a href="/all-collection">All Collection</a>
                  <a href="/sale">Sale</a>
                  <a href="/electronics">Electronics</a>
                </nav>
                <select className='header-select' name="" id="">
                  <option className='header-select-option' value="">More</option>
                </select>
                <div className='header-akk'>
                  <a href="/Regsitatsiya"><button className='header-akk-btn'> <img className='header-akk-icon' src="./header-icon.png" alt="" />Moy Account</button></a>
                  <a href="/cart"><button className='header-akk-savat-btn'><img className='header-karzinka' src="./header-karzinka.png" alt="" />Crat</button></a>
               </div>
              </div>
              <div className='header-bottom-select'>
                <div className='header-bottom-select-div'>
                  <select className='header-bottom-select1' name="Shop" id="">
                    <option className='header-bottom-select-option' value="">Home</option>
                    <option className='header-bottom-select-option' value="">Cotolog</option>
                    <option className='header-bottom-select-option' value="">Shop</option>
                    <option className='header-bottom-select-option' value="">Products</option>
                  </select>
                </div>
                <div className='header-bottom-input-div'>
                  <input className='header-bottom-input' type="text" name="" id="" placeholder='Search our products' />
                  <button className='header-bottom-input-btn'>Search</button>

                </div>
                <div className='header-bottom-info'>
                  <img className='icon' src="./icon.avif" alt="" />
                    <p className='p1'>whatsapp
                      +123456789
                    </p>
                   

                </div>
              </div>
            </header>
    <div className='akk-div'>
      <h2>User Information</h2>
      {user ? (
        <div>
          <p>Name: {user.name}</p>
          <p>Password: {user.password}</p>
        </div>
      ) : (
        <p>No user information available</p>
      )}
    </div>
    </>
  )
}
