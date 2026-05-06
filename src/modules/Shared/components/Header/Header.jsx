import React from "react";
import girlimage from "../../../../assets/imges/Girl.png";

export default function Header({title,description,imgUrl}) {
  return (
    <div className="bg-success headerbg text-white py-5 rounded rounded-3 mx-3 my-2">
      <div className="container">
        <div className="row align-items-center">

          {/* Text */}
          <div className="col-md-8">
            <h1 className="mb-3">
               {title} 
            </h1>
            <p className="mb-0">
             {description}
            </p>
          </div>

          {/* Image */}
          <div className="col-md-4 text-center text-md-end mt-4 mt-md-0">
            <img
              src={imgUrl}
              alt="header"
              className="img-fluid"
              style={{ maxHeight: "250px" }}
            />
          </div>

        </div>
      </div>
    </div>
  );  

}  


