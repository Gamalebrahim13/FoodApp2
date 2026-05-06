import React from "react";
import Header from "../../../Shared/components/Header/Header";
import favImg from "../../../../assets/imges/recipe.png"; // غيرها لو عندك صورة مناسبة

export default function FavList() {
  return (
    <>
      <Header
        title={"Favourite Items"}
        description={
          "Here you can see all your favourite items that you saved for later access"
        }
        imgUrl={favImg}
      />

      <div className="container mt-4">
        <h3>Favourite List Content</h3>
      </div>
    </>
  );
} 

