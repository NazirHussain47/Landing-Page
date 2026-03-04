import React, { useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link, Element } from 'react-scroll'
import menu_icon from '../../assets/menu-icon.png'


function Navbar(){

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () =>{
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    })}, []);

    function openSidebar(){
      const sidebar = document.querySelector('.sidebar');
      if(sidebar.style.width == '200px'){
        sidebar.style.width = '';
      }
      else{
        sidebar.style.width = '200px'
      }
    }
  

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt="Logo" className="logo" />
      <ul className='sidebar'>
        <li><Link to='hero' smooth offset={-250} duration={500}>Home</Link></li>
        <li><Link to='programs' smooth offset={-250} duration={500}>Programs</Link></li>
        <li><Link to='about' smooth offset={-250} duration={500}>About Us</Link></li>
        <li><Link to='campus' smooth offset={-250} duration={500}>Campus</Link></li>
        <li><Link to='testimonials' smooth offset={-250} duration={500}>Testimonials</Link></li>
        <li><Link className='btn' to='contact' smooth offset={-250} duration={500}>Contact Us</Link></li>
      </ul>
      <img src={menu_icon} alt="Menu Icon" className="menu-icon" onClick={openSidebar}/>      

      
    </nav>
  )
}

export default Navbar