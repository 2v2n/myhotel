import React from 'react'
import { Link } from 'react-router'

const Navigation = () => {
  return (
    <nav className='main-menu'>
        <li><Link to="/rooms">Rooms</Link></li>
        <li><Link to="/room-detail">room-detail</Link></li>
        <li><Link to="/">Rooms</Link></li>
        <li><Link to="/rooms">Rooms</Link></li>
        <li><Link to="/rooms">Rooms</Link></li>
        <li><Link to="/rooms">Rooms</Link></li>
    </nav>
  )
}

export default Navigation