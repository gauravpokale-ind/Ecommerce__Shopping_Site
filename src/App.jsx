import React, { lazy, Suspense } from 'react'
// import ProductList from './components/ProductList'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'

const ProductList= lazy(()=>import('./components/ProductList'))
const About= lazy(()=>import('./extraComponents/About'))
const Contact= lazy(()=>import('./extraComponents/Contact'))
const Help= lazy(()=>import('./extraComponents/Help'))
const Cart= lazy(()=>import('./components/Cart'))

function App() {
  return (
    
    <Router>
      <Navbar/>
      <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Suspense
          fallback={<div>Loading Products...</div>}>
            <ProductList/>
        </Suspense>} />
      </Routes>
       <Routes>
        <Route path="/Cart" element={<Cart />} />
        <Route path="/About" element={<About />} />
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/Help' element={<Help/>}/>
      </Routes> 
      </Suspense>
      
    </Router>
  )
}

export default App
