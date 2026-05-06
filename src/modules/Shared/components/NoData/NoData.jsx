import React from 'react'
import noDataImg from "../../../../assets/imges/images/no-data.png"
export default function NoData() {
  return (
    <div className='text-center '>
      <img src={noDataImg} alt="No Data" />
      <p className="my-1">No Data !</p>
      <p className="text-muted"> are you sure you want to delete this item ? if you are sure just click on delete it</p>
      
    </div>
  )
}
  


