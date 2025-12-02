import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './Addtocart.css'
import Addtocart from './Addtocart'
import Candybox from './Candybox'
// import Component1 from './assets/Component/Component1'
// import Calculator from './assets/Calculator/Calculator'
// import List from './ListAndKeys/list'
// import List2 from './ListAndKeys/List2'
// import UserList from './ListAndKeys/UserList'
// import UserList1 from './ListAndKeys/UserList1'
// import Effect from './assets/Component/effect'
import User from './ListAndKeys/user'
// import Get from './Axios/get'
import Product from './Axios/Product'
// import Code from './Axios/Quotes'
import Quotes from './Axios/Quotes'
import Navbar from './Axios/Navbar'
import UserList1 from './ListAndKeys/UserList1'


function App() {

  return (
    <>
      <div>
        {/* <Addtocart/> */}
        {/* <Candybox/> */}
        {/* <Component1/> */}
        {/* <Calculator/> */}
        {/* <List/> */}
        {/* <List2/> */}
        {/* <UserList/> */}
        {/* <UserList1/> */}
        {/* <Effect/> */}
       {/* <User/> */}
       {/* <Get/> */}
       <Product/>
       {/* <Quotes/> */}
       
       {/* <BrowserRouter>
       <Navbar/>
       <Routes>
        <Route path='/' element={<UserList1/>} />
        <Route path='/product' element={<Product/>}/>
        <Route path='/quotes' element={<Quotes/>}/>
        <Route path='/user' element={<User/>}/>
       </Routes>
       </BrowserRouter> */}
      </div>
      
    </>
  )
}

export default App
