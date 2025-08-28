import React, { useEffect, useState } from 'react'
import style from './Favourites.module.css'
import RecipeCard from '../RecipeCard/RecipeCard'

export default function Favourites() {
  const [favList,setFavList] = useState([])
  useEffect(()=>{
  const savedFav = JSON.parse(localStorage.getItem('favList'))||[]
  setFavList(savedFav)
  },[])
  console.log(favList)
  const removeFav =(recipe)=>{
  const updatedFav = favList.filter((item)=>item.id!==recipe.id)
  localStorage.setItem('favList',JSON.stringify(updatedFav))
  setFavList(updatedFav)
  }
  return (
    <div className='container p-8 mx-auto '>
    <h2 className='text-center font-bold text-2xl'>Favourites</h2>
    <div  className='grid grid-cols-12 gap-6 my-5'>
    {favList.length==0?<p>no favourites Itemes</p>:

     favList.map((recipe)=>{
      return <RecipeCard recipe={recipe} favourites={favList}  key={recipe.id} favFun={removeFav}/>
    })
  
    }
        </div>

    </div>
  )
}
