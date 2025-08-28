import React, { useState } from 'react'
import style from './RecipeCard.module.css'
import { FaHeart } from "react-icons/fa6";

export default function RecipeCard({recipe,favFun,favourites}) {
  const[openModal,setOpenModal] = useState(false)
  let isFav = favourites.some((fav)=>fav.id==recipe.id)


  return (
 <>
    <div className='relative bg-gray-200 dark:bg-gray-500 shadow-md overflow-hidden rounded-md col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3' key={recipe.id}>
           <img src={recipe.image_url} alt=""  className='w-full h-40 object-cover' onClick={()=>{setOpenModal(true)}}/>
           <h2 className='p-5 font-semibold capitalize'>{recipe.title}</h2>
          <FaHeart  className={`absolute right-2 bottom-2 ${isFav?'text-red-700':''}`} onClick={()=>favFun(recipe)}/>
           
    
          </div>
           {openModal&&<div className='z-2 fixed inset-0 bg-gray-500/70 flex justify-center items-center'>
            <div className='bg-white p-5 rounded-md max-w-md'>
            <h2 className='font-bold'>{recipe.title}</h2>
             <img src={recipe.image_url} alt=""  className='w-full'/>
             <p>publisher:{recipe.publisher}</p>
             <button className='bg-gray-500 p-3 text-white rounded-md' onClick={()=>setOpenModal(false)}>close</button>
            </div>
               </div>}
 </>
    
  )
}
