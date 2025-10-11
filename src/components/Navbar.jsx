import React from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'
import { useSelector } from 'react-redux'

function Navbar() {
    const cartItems=useSelector(state=>state.cart.items);
    return (
        <nav>
            <header className=''>
                <div className="shoppingCart">
                    <h1 className='headLine'><Link to="/">Shopping Cart</Link></h1>       
                    <div className="shopping-item">
                        <Link to="/">Home</Link>
                        <Link to="/About">About</Link>
                        <Link to="/Contact">Contact</Link>
                        <Link to="/Help">Help</Link>
                        <Link to="/cart">Cart({cartItems.length})</Link>
                    </div>
                </div>
            </header>
        </nav>
    )
}

export default Navbar
