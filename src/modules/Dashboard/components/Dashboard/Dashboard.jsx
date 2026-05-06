import React from 'react'
import Header from '../../../Shared/components/Header/Header'
import imgUrl from '../../../../assets/imges//Girl.png'
import { useNavigate } from 'react-router-dom';
export default function Dashboard({LoginDtata}) {
  const navigate = useNavigate();
  return (
    <>
    <Header
      title={`welcome ${LoginDtata?.userName || "User"}`}
    description={'This is a welcoming screen for the entry of the application , you can now see the options'}
    imgUrl={imgUrl}/>

     <div className="container-fluid minrecipe mt-2 rounded-4">
        <div className="row  justify-content-between align-items-center p-2">
          <div className="col-md-8 colorp ">
            <h5>Fill the <span className="spancolor" >Recipes</span>!</h5>
            <p>you can now fill the meals easily using the table and form , click here and sill it with the table !</p>
          </div>
          <div className="col-md-4  text-end">
            <button onClick={()=>navigate("/dashboard/RecepeList")} className="btn btn-success  " >
              Fill Recipes <i className="fa fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
  