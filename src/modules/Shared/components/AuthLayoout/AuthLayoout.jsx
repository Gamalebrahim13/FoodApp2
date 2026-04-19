import React from 'react'
import { Outlet } from 'react-router-dom'
import AuthLogo from '../../../../assets/imges/AuthLogo.png'
export default function AuthLayoout() {
  return (
    <div className='auth-container  bg-success'> 
    <div className='container-fluid bg-overlay'>

      <div className="row vh-100 justify-content-center align-items-center">

        <div className="col-lg-4 col-md-6 bg-white rounded rounded-2 px-5 py-3">
          <div className="logo-container text-center">
            <img className='w-75' src={AuthLogo} alt="logo" />
          </div>
          <Outlet />
        </div>
      </div>
    

    </div>
    
    
    </div>

  )
}
