import React, { useEffect, useState } from 'react'
import style from './Navbar.module.css'
import { Link, useLocation } from 'react-router-dom'
import { MdDarkMode } from "react-icons/md";
import { FaHeart } from "react-icons/fa6";
import { FaSun } from "react-icons/fa6";
import { TiDeviceDesktop } from "react-icons/ti";






export default function Navbar({setQuery}) {
  const[darkMode,setDarkMode] = useState(localStorage.getItem('theme')||null)
  let loc = useLocation()
  useEffect(()=>{
  document.documentElement.className = darkMode?'dark':''
  localStorage.setItem('theme',darkMode?'dark':'')
  },[darkMode])
  console.log('system theme',window.matchMedia("(prefers-color-scheme: dark)").matches)
  function handleDarkModeSystem (){
    if(window.matchMedia("(prefers-color-scheme: dark)").matches==true){
      document.documentElement.classList.add('dark')
       localStorage.setItem('theme','dark')
       setDarkMode('dark')
    }
    else{
      document.documentElement.classList.remove('dark')
       localStorage.setItem('theme','')
       setDarkMode(null)

    }
  }
  return (
    <nav className='flex justify-between items-center dark:bg-gray-300 bg-gray-900 text-white py-5 px-7'>
    <Link to='/' className='font-bold text-3xl'>Forkify</Link>
{loc.pathname!=='/favourites' &&   <input type="text" onChange={(e)=>setQuery(e.target.value)} placeholder='search ...' className='bg-white rounded-md  px-5 py-3 text-gray-600 md:w-[500px] w-[200px]'/>
}    <div className="icons flex gap-3">
    <button onClick={()=>setDarkMode(!darkMode)}>
    {darkMode?<FaSun  fontSize={'25px'}/>
:<MdDarkMode  fontSize={'25px'}/>
    }
    </button>
    <TiDeviceDesktop fontSize={'25px'} onClick={handleDarkModeSystem}/>
    <Link to='/favourites'>
    <FaHeart  fontSize={'25px'}/>
    </Link>
    </div>
    </nav>
  )
}
