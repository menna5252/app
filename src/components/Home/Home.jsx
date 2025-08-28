import React, { useEffect, useState } from 'react'
import style from './Home.module.css'
import axios from 'axios'
import Catalog from '../Loading/Loading'
import RecipeCard from '../RecipeCard/RecipeCard';



export default function Home({query}) {

  const[recipeList ,setRecipeList] = useState([])
  const[loading,setLoading] = useState(false)
  const[favourites,setFavourites] = useState([])


  useEffect(()=>{
    const savedFav = JSON.parse(localStorage.getItem('favList'))||[]
    setFavourites(savedFav)
  getDate()
  },[query])


async function getDate(){
setLoading(true)
  try{
    const {data} = await axios.get(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${query}&key=b37ecaff-42bd-4bab-bb57-dc76236ad724`)
    console.log(data.data.recipes)
    setRecipeList(data.data.recipes)

  }
  catch(error){
  console.log(error)
  }
  finally{
    setLoading(false)
  }
  
}
const handleToggle =(recipe)=>{
let isFav = favourites.some((fav)=>fav.id==recipe.id)
let updatedFavourites;
if(isFav){
updatedFavourites =  favourites.filter((fav)=>fav.id!==recipe.id)
}
else{
  updatedFavourites =[...favourites,recipe]
}
setFavourites(updatedFavourites)
localStorage.setItem('favList',JSON.stringify(updatedFavourites))
}
  return (
    <>
    {loading&&<Catalog/>}
    <div className='container p-8 mx-auto grid grid-cols-12 my-5 gap-6'>
     {recipeList.length>0&&
     recipeList.map((recipe)=>{
      return <RecipeCard key={recipe.id} recipe={recipe} favFun={handleToggle} favourites={favourites}/>
     })
   }
    </div>
   
    </>
  )
}
