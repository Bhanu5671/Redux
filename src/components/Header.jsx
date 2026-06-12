import React from 'react'
import Cart from './Cart'
import { FiHeart, FiSearch, FiUser } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className="header">
            <div className="logo">
                <span>W</span>ebtechie
            </div>

            <nav className="nav">
                <Link to="/">Home</Link>
                <Link>New Arrivals</Link>
                <Link>Kurtis</Link>
                <Link>Co-ords</Link>
                <Link>Sale</Link>
            </nav>

            <div className="actions">
                <FiSearch />
                <FiHeart />
                <FiUser />
                <Cart />
            </div>
        </header>
    )
}
