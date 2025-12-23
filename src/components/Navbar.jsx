import React from 'react'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'

function Navbar() {

  const items = useSelector((state) => state.cart.items)
  return (
    <div>
      <nav className="navbar navbar-expand-md navbar-warning bg-warning">
        <a className="navbar-brand" href="#">Redux Store</a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item mx-3 ">
              <NavLink className="nav-link font-weight-bold" to="/">Home</NavLink>
            </li>
            <li className="nav-item mx-3 md-my-0">
              <NavLink className="nav-link" to="/cart">Cart</NavLink>
            </li>
            {
              items.length >=1 &&
            <span className='item-count' > {items.length} </span>
            }
            <li className="nav-item mx-3 md-my-0">
              <NavLink className="nav-link" to="/album">Album</NavLink>
            </li>
            <li className="nav-item mx-3 md-my-0">
              <NavLink className="nav-link" to="/users">Users</NavLink>
            </li>
            <li className="nav-item mx-3 md-my-0">
              <NavLink className="nav-link" to="/setting">Setting</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>

  )
}

export default Navbar
