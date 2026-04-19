import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AuthLayoout from './modules/Shared/components/AuthLayoout/AuthLayoout'
import NotFound from './modules/Shared/components/NotFound/NotFound'
import Login from './modules/Authentication/components/Login/Login'
import Register from './modules/Authentication/components/Register/Register'
import ForgetPass from './modules/Authentication/components/ForgetPass/ForgetPass'
import ResetPass from './modules/Authentication/components/ResetPass/ResetPass'
import MasterLayout from './modules/Shared/components/MasterLayout/MasterLayout'
import Dashboard from './modules/Dashboard/components/Dashboard/Dashboard'
import RecepeData from './modules/Recipes/components/RecepeData/RecepeData'
import RecepeList from './modules/Recipes/components/RecepeList/RecepeList'
import CategoriesList from './modules/Categories/components/CategoriesList/CategoriesList'
// import UsreList from './modules/Users/components/UsreList/UsreList'
import FavList from './modules/Favourites/components/FavList/FavList'
import VerfiyAccount from './modules/Authentication/components/VerfiyAccount/VerfiyAccount'
import UsreList from './modules/Users/components/UsreList/UsreList'

function App() {
      const routes = createBrowserRouter(

        [

        {
          path: "",
          element: <AuthLayoout />,
          errorElement: <NotFound />,
          children:[
            {index: true, element: <Login />},
            {path: "login", element: <Login />},
            {path: "Register", element: <Register />},
            {path: "ForgetPass", element: <ForgetPass />},
            {path: "VerifyAccount", element: <VerfiyAccount />},
            {path: "ResetPass", element: <ResetPass />},
          ]
     },
        {
           path: "dashboard",
          element: <MasterLayout />,
          errorElement: <NotFound />,
          children:[
            {index: true, element: <Dashboard />},
            // {path: "", element: <Dashboard />},
            {path: "RecepeData", element: <RecepeData />},
            {path: "RecepeList", element: <RecepeList />},
            {path: "CategoriesList", element: <CategoriesList />},
            {path: "UsersList", element: <UsreList />},
            {path: "favourites", element: <FavList />},
            ]
        },
          
        ]
      )

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
