import React from 'react'
import { Outlet } from 'react-router-dom'
import AuthLogo from '../../../../assets/imges/AuthLogo.png'
export default function AuthLayoout() {
  return (
    <div className='auth-container  bg-success'> 
    <div className='container-fluid bg-overlay'>

      <div className="row vh-100 justify-content-center align-items-center">

       <div className="col-12 d-flex justify-content-center">
  <div className="bg-white rounded px-5 py-3 auth-box w-100">
    <div className="text-center">
      <img className="w-50" src={AuthLogo} alt="logo" />
    </div>

    <Outlet />
  </div>
</div>
      </div>
    

    </div>
    
    
    </div>

  )
}
