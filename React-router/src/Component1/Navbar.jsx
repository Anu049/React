import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
        <nav>
          <h3>Links:</h3>
      <Link to="/"><h3><i>Home</i></h3> </Link>
      <Link to="/about"><h3><i>About</i></h3></Link>
      <Link to="/contact"><h3><i>Contact</i></h3></Link>
      </nav>
    </div>
  )
}
