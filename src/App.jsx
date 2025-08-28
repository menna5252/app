import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Favourites from './components/Favourites/Favourites'
import NotFound from './components/NotFound/NotFound'


function App() {

  const[query,setQuery] = useState('pizza')

let routes = createBrowserRouter([{
  path:'',element:<Layout setQuery={setQuery}/>,children:[
    {index:true,element:<Home query={query}/>},
    {path:'favourites',element:<Favourites/>},
    {path:'*',element:<NotFound/>}

  ]
}])

  return (
    <RouterProvider router={routes}>
   
    </RouterProvider>
  )
}

export default App
