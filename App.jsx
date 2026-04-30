import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Cotolog from './componet/Cotolog'
import AllCollection from './componet/AllCollection'
import Sel from './componet/Sel'
import Electronics from './componet/Electronics'
import Akk from './componet/Akk'
import Cart from "./componet/Cart"
import { useEffect, useState } from 'react'
import Productshop from './componet/Productshop'
import Regsitatsiya from './componet/Regsitatsiya'
import Section3Aksiyalar from './componet/Section3Aksiyalar'
import Header from './componet/Header'

function App() {

  const [inp1, setInp1] = useState("")
  const [inp2, setInp2] = useState("")
  const [produkt, setProdukt] = useState([])
  const [ab, setAb] = useState(null)

  let navigate = useNavigate()

  // LOGIN
  let reg = (e) => {
    e.preventDefault()

    fetch("https://694f6bff8531714d9bce15bf.mockapi.io/LoginApi")
      .then(res => res.json())
      .then(data => {
        let user = data.find(item =>
          item.name === inp1 && item.pasword === inp2
        )

        setAb(user)

        if (user) {
          navigate('/')
        } else {
          alert("Login xato!")
        }
      })
  }

  // PRODUCTS
  useEffect(() => {
    fetch('https://694f6bff8531714d9bce15bf.mockapi.io/efgergergefrgegfe')
      .then(res => res.json())
      .then(data => setProdukt(data))
  }, [])

  return (
    <Routes>

      <Route path='/' element={<Header produkt={produkt} />} />

      <Route path="/cotolog" element={<Cotolog />} />
      <Route path="/all-collection" element={<AllCollection />} />
      <Route path="/sale" element={<Sel />} />
      <Route path="/electronics" element={<Electronics />} />
      <Route path="/cart" element={<Cart />} />

      <Route
        path="/Regsitatsiya"
        element={<Regsitatsiya reg={reg} setInp1={setInp1} setInp2={setInp2} />}
      />

      <Route path="/reg" element={<Akk user={ab} />} />
      <Route path="/product-shop" element={<Productshop />} />
      <Route path="/section3-aksiyalar" element={<Section3Aksiyalar />} />

    </Routes>
  )
}

export default App