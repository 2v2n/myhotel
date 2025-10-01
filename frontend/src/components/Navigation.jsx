import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <nav className="mainmenu mobile-menu">
       <ul>
           <li><Link to="/rooms">Rooms</Link></li>
           <li><Link to="/rooms">About</Link></li>
           <li><Link to="/rooms">Service</Link></li>
           <li><Link to="/rooms">Contact</Link></li>
       </ul>
    </nav>    
  )
}

export default Navigation