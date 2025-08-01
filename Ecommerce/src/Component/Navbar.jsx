import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
     <ul style={{display:'flex',backgroundColor:'black',justifyContent:"end",padding:'30px'}}>
       <li style={{listStyle:'none',}} ><Link style={{textDecoration:'none',marginLeft:'40px',color:"white"}} to='/'>Home</Link></li>
        <li style={{listStyle:'none'}}  ><Link style={{textDecoration:'none',color:"white",marginLeft:'40px'}} to='/About'>About</Link></li>
        <li style={{listStyle:'none'}}><Link style={{textDecoration:'none',color:"white",marginLeft:'40px'}} to='/Account'>Account</Link></li>
        <li style={{listStyle:'none'}}><Link style={{textDecoration:'none',color:"white",marginLeft:'40px'}} to='/Contact'>Contact</Link></li>
</ul>

    </div>
  )
}

export default Navbar