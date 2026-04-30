import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination} from 'swiper/modules';
export default function Header({ produkt }) {

  const [sorch, setSorch] = useState("")
  const [api, setApi] = useState([])
  const [apiset, setApiset] = useState('all')
  const [filtered, setFiltered] = useState([])
  const[loading, setLoading] = useState(true)
  const [nav, setNav] = useState(false)
  useEffect(() => {
    fetch("https://694f6bff8531714d9bce15bf.mockapi.io/LoginApi")
      .then(res => res.json())
      .then(data => {setApi(data); setLoading(false)})
  }, [])
  const search = () => {
    const filtered1 = produkt.filter((item) =>
      item.name.toLowerCase().includes(sorch.toLowerCase())
    )
    setFiltered(filtered1)
  };
  let datafiltered = produkt.filter(item => item.key === "aksesuar")
  let datafilter2 = produkt.filter(item => item.key === "texnika")
  let datafilter3 = produkt.filter(item => item.key === "smartfon")
  let datafilter4 = produkt.filter(item => item.all === "all")
  console.log(nav)

 
  return (
    <div className='container'> 
      <header>
        <div className='header '>
          <h1  className='logo slide-in-blurred-left '>Big-Market</h1>

          <i onClick={() => setNav(!nav)} class="icon fa-solid fa-bars"></i>
          <nav className='nav1'>
            <Link className='slide-in-blurred-left' to="/">Home</Link>
            <Link className='slide-in-blurred-left' to="/cotolog">Cotolog</Link>
            <Link className='slide-in-blurred-left' to="/all-collection">All Collection</Link>
            <Link className='slide-in-blurred-left' to="/sale">Sale</Link>
            <Link className='slide-in-blurred-left' to="/electronics">Electronics</Link>
          </nav>
          
        <div className="nav-none">
            <nav className={nav == true ? 'nav2' : 'nav3'}>
            <Link className='slide-in-blurred-left' to="/">Home</Link>
            <Link className='slide-in-blurred-left' to="/cotolog">Cotolog</Link>
            <Link className='slide-in-blurred-left' to="/all-collection">All Collection</Link>
            <Link className='slide-in-blurred-left' to="/sale">Sale</Link>
            <Link className='slide-in-blurred-left' to="/electronics">Electronics</Link>
          </nav>
        </div>
         

          <select className='header-select slide-in-blurred-left'>
            <option className='header-select-option'>More</option>
          </select>

          <div className='header-akk slide-in-blurred-left'>
            <a href="/Regsitatsiya">
              <button className='header-akk-btn'>
                <img className='header-akk-icon' src="./header-icon.png" />
                Moy Account
              </button>
            </a>

            <a href="/cart">
              <button className='header-akk-savat-btn'>
                <img className='header-karzinka' src="./header-karzinka.png" />
                Cart
              </button>
            </a>
          </div>
          
        </div>

        {/* BOTTOM HEADER */}

      </header>

       <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide><img className='swiper-slide-image' src="./camera1.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camer2.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera3.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera1.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera2.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera3.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera1.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera2.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera3.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera1.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src="./camera2.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img className='swiper-slide-image' src ="./camera3.jpg" alt="" /></SwiperSlide>
      </Swiper>
    </>

      {/* CATEGORY SECTION */}
      <section>
        <div className="section-menu">

          <div onClick={() => setApiset('all')} className='section-menu-card'>
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/06_b1eef8d1-9a55-41c2-93e3-12d946eca219_70x.png?v=1698406744" alt="" />
            <p className='section-menu-card-name'>All product</p>
          </div>
          <div onClick={() => setApiset('elektroni')} className='section-menu-card'>
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/03_1_70x.png?v=1698406744" alt="" />
            <p className='section-menu-card-name'>Электроника</p>
          </div>
          <div onClick={() => setApiset('kampyuet-aksesuar')} className='section-menu-card'>
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/04_0e0775b1-50b0-470f-860f-336a47d37d2a_70x.png?v=1698406743" alt="" />
            <p className='section-menu-card-name'>Аксесувар на смарфони</p>
          </div>
          <div onClick={() => setApiset('smartfone')} className='section-menu-card'>
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/02_1_70x.png?v=1698406743" alt="" />
            <p className='section-menu-card-name'>Фотоаппарат Snap</p>
          </div>

        </div>
      </section>  
      <div className='header-bottom-select'>

        <div className='header-bottom-select-div'>
          <select className='header-bottom-select1'>
            <option className='header-bottom-select-option'>Home</option>
            <option className='header-bottom-select-option'>Cotolog</option>
            <option className='header-bottom-select-option'>Shop</option>
            <option className='header-bottom-select-option'>Products</option>
          </select>
        </div>

        <div className='header-bottom-input-div'>
          <input
            className='header-bottom-input'
            placeholder='Search our products'
            onChange={(e) => setSorch(e.target.value)}
          />
          <button onClick={search} className='header-bottom-input-btn'>Search</button>
        </div>

        <div className='header-bottom-info'>
          <img className='icon' src="./icon.avif" />
          <p className='p1'>
            whatsapp <br />
            +123456789
          </p>
        </div>

      </div>
      <div className="product-div">
        {filtered.map((item) => (
          <Link to="/product-shop" state={{ item }} key={item.id}>
            <div className='product'>
              <img src={item.img} />
              <p className='product-title'>{item.title}</p>
              <p className='product-name'>{item.name}</p>
              <p className='product-price'>{item.price}</p>
            </div>
          </Link>
        ))}
      </div>

      {apiset === "all" &&
        <section>
          <div className='product-div'>

            {datafilter4.map((item) => (
              <Link to="/product-shop" state={{ item }} key={item.id}>
                <div className='product'>
                  <img src={item.img} />
                  <p className='product-price'>{item.price}</p>
                  <p className='product-title'>{item.title}</p>
                  <p className='product-name'>{item.name}</p>
                  <p className='product-description'>{item.description}</p>
                  <button className='Buy'>Buy</button>
                </div>
              </Link>
            ))}

          </div>
        </section>}


      {apiset === "kampyuet-aksesuar" &&
        <section>
          <div className='product-div'>

            {datafiltered.map((item) => (
              <Link to="/product-shop" state={{ item }} key={item.id}>
                <div className='product'>
                  <img src={item.img} />
                  <p className='product-price'>{item.price}</p>
                  <p className='product-title'>{item.title}</p>
                  <p className='product-name'>{item.name}</p>
                  <button className='Buy'>Buy</button>
                  <p className='product-description'>{item.description}</p>
                </div>
              </Link>
            ))}

          </div>
        </section>
      }
      {apiset === "elektroni" &&
        <section>
          <div className='product-div'>

            {datafilter2.map((item) => (
              <Link to="/product-shop" state={{ item }} key={item.id}>
                <div className='product'>
                  <img src={item.img} />
                  <p className='product-price'>{item.price}</p>
                  <p className='product-title'>{item.title}</p>
                  <p className='product-name'>{item.name}</p>
                  <button className='Buy'>Buy</button>
                  <p className='product-description'>{item.description}</p>
                </div>
              </Link>
            ))}

          </div>
        </section>
      }
      {apiset == "smartfone" &&
        <div className='product-div'>

          {datafilter3.map((item) => (
            <Link to="/product-shop" state={{ item }} key={item.id}>
              <div className='product'>
                <img src={item.img} />
                <p className='product-price'>{item.price}</p>
                <p className='product-title'>{item.title}</p>
                <p className='product-name'>{item.name}</p>
                  <button className='Buy'>Buy</button>
                <p className='product-description'>{item.description}</p>
              </div>
            </Link>
          ))}

        </div>}



      <section>
        <div className="section-3-box">

          <Link to='/section3-aksiyalar'>
            <div className="card-section3">
              <p className='section3-name'>Следующее поколение</p>
              <h4 className='section3-text'>Google VR</h4>
              <button className='section3-btn1'>Купить</button>
            </div>
          </Link>

          <Link to='/section3-aksiyalar'>
            <div className="card-section3-5">
              <p className='section3-name'>Скидки до 70%</p>
              <h4 className='section3-text'>Logi Pro</h4>
              <button className='section3-btn2'>Заказать</button>
            </div>
          </Link>
          <Link to='/section3-aksiyalar'>
            <div className="card-section3-2">
              <p className='section3-name'>Скидки до 70%</p>
              <h4 className='section3-text'>Logi Pro</h4>
              <button className='section3-btn2'>Заказать</button>
            </div>
          </Link>
          <Link to='/section3-aksiyalar'>
            <div className="card-section3-4">
              <p className='section3-name'>Скидки до 70%</p>
              <h4 className='section3-text'>Logi Pro</h4>
              <button className='section3-btn2'>Заказать</button>
            </div>
          </Link>
        </div>
      </section>
      <section className='section--4'>
        <div className='section-allbox'>
          <div className="section4-box">
            <div className='aypat-div'>
              <p className='aypat-text2'>Получите скидку 20%</p>
              <p className='aypat-text1'>Новый Mac 8 Pro</p>
            </div>
            <div className='iphone7'>
              <p className='iphone7-text1'>Новый Surface, магазин!</p>
              <p className='iphone7-text2'>Microsoft Studi</p>
            </div>
          </div>
          <div className='section4-card'>
            <img className='section4-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/products/03_390x.jpg?v=1601984124" alt="" />
            <p className='section4-card-text-name'>Culpa Quiocia Desunt</p>
            <p className='section4-text-text'>Бренд Fashion создает коллекции спродуманным дизайном с 2010 года. Онпредлагает женственные...
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odit voluptates architecto ducimus sequi ex qui accusamus voluptatum, odio mollitia harum.
            </p>

            <p className='section4-card-text-price'>1.500.00$</p>
            <button className='section4-card-div-2-btn-4'>Купить</button>

          </div>

          <div className='section4-card-div-2'>
            <p className='section4-card-div-2-text1'>Выгодное предложение этого сезона!</p>
            <p className='section4-card-div-2-text2'>Google Pixel Speaker!</p>
            <button className='section4-card-div-2-btn'>Купить</button>
          </div>
        </div>
      </section>

      <div className='product-div'>


        {api.map((item) => (
          <Link to="/product-shop" key={item.id} state={{ item }}>
            <div className='product'>
              <img className='product-img' src={item.img} />
              <p className='product-price'>{item.price}</p>
              <p className='product-title'>{item.title}</p>
              <p className='product-name'>{item.name}</p>
              <p className='product-description'>{item.description}</p>
                  <button className='Buy'>Buy</button>
           
            </div>
          </Link>
        ))}

      </div>
      <main>
        <section>
          <div className="section5-box">
            <div className='section5-card'>
              <button className='section5-card-btn1'>Отзывы</button>
              <div className="section5-img-div">
                <img className='section5-card-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/files/user2_64fa81fe-dff8-43a5-8698-e91d2e87136f_80x80.jpg?v=1613701814" alt="" />
                <p className='section5-card-text1'>Новый продуктВеб-
                  дизайнер</p>

              </div>
              <p className='section5-card-text2'>Описание нового  Duis Faucibus Enim Vitae NunMolestie, Nec Facilisis Arcu Pulvinar.Нуллам... продукта</p>
            </div>

            <div className='section5-card-2'>
              <p className='section5-card-2-text1'>Получите скидку до 70% на Playstation VR!</p>
              <p className='section5-card-2-text2'>Новый Apple Mini iPad 4</p>
              <button className='section5-card-2-btn2'>Большая распродажа @ Лучшие предложения</button>
            </div>
          </div>
        </section>
      </main>
      <main>
        <section className='section6'>
          <div className="section6-box">
            <div className="section6-card-1">
              <div className="section6-div-text">
                <p className='section6-card-1-text1'>Скидка до 30%</p>
                <p className='section6-card-1-text2'>Google Профессионал</p>
                <button className='section6-card-1-btn'>Иди, магазин</button>
              </div>
            </div>
            <div className="section6-card-2-">
              <div className="section6-div-text">
                <p className='section6-card-1-text1'>Скидка до 30%</p>
                <p className='section6-card-1-text2'>Google Профессионал</p>
                <button className='section6-card-1-btn'>Иди, магазин</button>
              </div>
            </div>
            <div className="section6-card-3">
              <div className="section6-div-text">
                <p className='section6-card-1-text1'>Скидка до 30%</p>
                <p className='section6-card-1-text2'>Google Профессионал</p>
                <button className='section6-card-1-btn'>Иди, магазин</button>
              </div>
            </div>
            <div className="section6-card-4">
              <div className="section6-div-text">
                <p className='section6-card-1-text1'>Скидка до 30%</p>
                <p className='section6-card-1-text2'>Google Профессионал</p>
                <button className='section6-card-1-btn'>Иди, магазин</button>
              </div>
            </div>


          </div>
        </section>
      </main>
      <div className='product-div'>

        {api.map((item) => (
          <Link to="/product-shop" key={item.id} state={{ item }}>
            <div className='product'>
              <img className='product-img' src={item.img} />
              <p className='product-price'>{item.price}</p>
              <p className='product-title'>{item.title}</p>
              <p className='product-name'>{item.name}</p>
                  <button className='Buy'>Buy</button>
              <p className='product-description'>{item.description}</p>
            </div>
          </Link>
        ))}
  
      </div>
      <main>
        <section>
          <h1>Последние записи в блоге
          </h1>
          <div className="all-box-div">
            <div className="card-1-section">
              <img className='section-7-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/articles/blog-05_85a1f35b-8724-4543-958f-34fa414d2d32_370x240.jpg?v=1553772001" alt="" />
              <p className='chislo'>17 января 2019 г.</p>
              <p className='text-card-1'>На временах года земля</p>
              <p className='text-card-2'>Зачем мы это делаем? ИзданиеElectronics Weekly считает...</p>

            </div>
            <div className="card-1-section">
              <img className='section-7-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/articles/blog-04_6aba8d1f-1c07-4842-9df0-dae988f2d4bc_370x240.jpg?v=1553771975https://theme-biggmarket.myshopify.com/cdn/shop/articles/blog-04_6aba8d1f-1c07-4842-9df0-dae988f2d4bc_370x240.jpg?v=1553771975" alt="" />
              <p className='chislo'>Делитесь любовью</p>
              <p className='text-card-1'>Срок продлен. Мы по-прежнему...</p>
              <p className='text-card-2'>Зачем мы это делаем? ИзданиеElectronics Weekly считает...</p>

            </div>
            <div className="card-1-section">
              <img className='section-7-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/articles/blog-02_31b14601-2fe6-4371-bedd-fd57c8bb71aa_370x240.jpg?v=1553771906" alt="" />
              <p className='chislo'>17 января 2019 г.</p>
              <p className='text-card-1'>С настоящего момента мы являемся се</p>
              <p className='text-card-2'>Какие темы будут обсуждаться на этойнеделе? Есть...</p>

            </div>
            <div className="card-1-section">
              <img className='section-7-img' src="https://theme-biggmarket.myshopify.com/cdn/shop/articles/blog-03_370x240.jpg?v=1553771952" alt="" />
              <p className='chislo'>17 января 2019 г.</p>
              <p className='text-card-1'>Viderer voluptatum te eum</p>
              <p className='text-card-2'>Компания Raytheon UK готовится
                получить то, что она описывает как...</p>

            </div>
          </div>
        </section>
      </main>

      <main>
        <section>
          <p className='p3'>Производители</p>
          <div className="div-section">
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/brand-logo-04.png?v=1613701822" alt="" />
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/brand-logo-05.png?v=1613701822" alt="" />
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/brand-logo-06.png?v=1613701822" alt="" />
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/brand-logo-07.png?v=1613701822" alt="" />
            <img src="https://theme-biggmarket.myshopify.com/cdn/shop/files/brand-logo-08.png?v=1613701822" alt="" />
          </div>
        </section>
      </main>
      <section className='section-map'>
        <iframe className='map' src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d187.2381570245409!2d69.21560494586703!3d41.33473361056768!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8bfe2c9dfdb7%3A0x4e70e6b88f98e874!2sMARS%20IT%20Tinchlik!5e0!3m2!1sru!2s!4v1776663695843!5m2!1sru!2s" width="1100" height="480" allowfullscreen="" loading="lazy"    referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div className='section-map-div'>

          <div className="form-box">
            <form className="form">
              <span className="title">Sign up</span>
              <span className="subtitle">
                Create a free account with your email.
              </span>

              <div className="form-container">
                <input type="text" className="input" placeholder="Full Name" />
                <input type="email" className="input" placeholder="Email" />
                <input type="password" className="input" placeholder="Password" />
              </div>

              <button type="submit">Sign up</button>
            </form>


          </div>


        </div>
      </section>


    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h3>Biz haqimizda</h3>
          <p>Topshirish punktlari</p>
          <p>Vakansiyalar</p>
        </div>
        <div className="footer-box">
          <h3>Foydalanuvchilarga</h3>
          <p>Biz bilan bog‘lanish</p>
          <p>Savol-Javob</p>
        </div>

        <div className="footer-box">
          <h3>Tadbirkorlarga</h3>
          <p>Uzumda sotish</p>
          <p>Sotuvchi kabinetiga kirish</p>
          <p>Topshirish punktini ochish</p>
        </div>

       
        <div className="footer-box">
          <h3>Ilovani yuklab olish</h3>

          <div className="store-buttons">
            <img className='app-store' src="https://cdn-icons-png.flaticon.com/512/0/747.png" alt="appstore" />
            <img className='google-play' src="https://cdn-icons-png.flaticon.com/512/888/888857.png" alt="googleplay" />
          </div>

          <h4>Uzum ijtimoiy tarmoqlarda</h4>

          <div className="social-icons">
            <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" />
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111646.png" />
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" />
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" />
          </div>
        </div>

      </div>
    </footer>
    </div >
  )
}