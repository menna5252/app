import React from 'react'
import style from './Layout.module.css'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

Footer

export default function Layout({setQuery}) {
  return (
   <div className='min-h-screen flex flex-col justify-between'>
   <Navbar setQuery={setQuery}/>
   <div className='flex-grow-1'>
   <Outlet/>
   </div>
   <Footer/>
   </div>
  )
}
