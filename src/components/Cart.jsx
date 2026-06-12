import React from 'react'
import { FiShoppingBag } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function Cart() {

  const cartSelector = useSelector((state) => state.cart)

  return (
    <Link to={"/cart"}>
      <div className="cart">
        <FiShoppingBag />
        <span>{cartSelector.items.length}</span>
      </div>
    </Link>
  )
}
