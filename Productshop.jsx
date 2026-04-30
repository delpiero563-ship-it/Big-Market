import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Productshop({ }) {
  const location = useLocation()
  const item = location.state?.item
  const [count, setCount] = useState(0);

  const plus = () => {
    setCount(count + 1);
  };

  const minus = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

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

      <div className='product-add-cart '>

        <div className='product-shop-img-div'>
          <img className='product-shop-img' src={item.img} alt="" />
        </div>
        <div className='product-shop-info'>
          <p className='product-shop-name'>{item.name}</p>
          <p>Wireless earbuds are small electronic audio devices that fit inside your ears and connect to other devices using Bluetooth technology. They allow users to listen to music,
            Wireless earbuds use Bluetooth signals to connect to smartphones, laptops, or tablets.Each earbud has:a speaker (driver) for sound🔊 Sound QualitySound quality depends on:Driver size (bigger = better bass)Audio codec (AAC, SBC, aptX)Noise isolationHigher-quality earbuds provide:clear vocalsdeep bass
            Extra features (ANC, waterproof, etc.) watch videos, and make phone calls without using cables.</p>
          <p className='product-shop-price'>{item.price}</p>

          <div className='product-shop-set-cart'>

            <button className='product-shop-set-cart-btn' onClick={plus}>+</button>
            <p className='product-shop-set-cart-count'>{count}</p>
            <button className='product-shop-set-cart-btn' onClick={minus}>-</button>

            <button className='product-add-cart-btn'>Add to Cart</button>
          </div>
        </div>

      </div>
    </>
  )
}
