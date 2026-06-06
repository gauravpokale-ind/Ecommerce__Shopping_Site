import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './navbar.css'
import { useSelector } from 'react-redux'
import { Button } from '@mui/material'

function Navbar() {
    const navigate = useNavigate();

    const cartItems = useSelector(state => state.cart.items);

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn"); 
        navigate("/login");
    };
    return (
        <nav>
            <header className=''>
                <div className="shoppingCart">
                    <h1 className='headLine'><Link to="/productList">Shopping Cart</Link></h1>
                    <div className="shopping-item">
                        <Button sx={{margin: '10px',}} onClick={handleLogout}>
                            Logout
                        </Button>
                        <Link to="/productList">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/help">Help</Link>
                        <Link to="/cart">Cart({cartItems.length})</Link>
                    </div>
                </div>
            </header>
        </nav>
    )
}

export default Navbar
