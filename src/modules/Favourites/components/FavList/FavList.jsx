import React, { useEffect, useState } from "react";

import Header from "../../../Shared/components/Header/Header";
import favImg from "../../../../assets/imges/recipe.png";

import {
  getFavoriteRecipes,
  deleteFavoriteRecipe,
} from "../../../../api/module/favs";

import {
  FaHeart,
  FaTag,
} from "react-icons/fa";

import { toast } from "react-toastify";

import NoData from "../../../Shared/components/NoData/NoData";

export default function FavList() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH FAVORITES
  // =========================
  const fetchFavorites = async () => {
    try {
      const res = await getFavoriteRecipes();

      setFavorites(
        Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
          ? res
          : []
      );
    } catch (error) {
      console.log(error);
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  // =========================
  // REMOVE FAVORITE
  // =========================
  const handleRemoveFavorite = async (id) => {
    try {
      await deleteFavoriteRecipe(id);

      setFavorites((prev) =>
        prev.filter((item) => item.id !== id)
      );

      toast.success(
        "Recipe removed from favorites"
      );
    } catch (error) {
      console.log(error);

      toast.error(
        "Error removing recipe"
      );
    }
  };

  return (
    <>
      <Header
        title={"Favourite Items"}
        description={
          "Here you can see all your favourite recipes"
        }
        imgUrl={favImg}
      />

      <div className="container-fluid px-2 px-md-4 mt-4">
        {/* TOP HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h4 className="fw-bold mb-1">
              Favourite Recipes
            </h4>

            <p className="text-muted mb-0">
              Your saved recipes list
            </p>
          </div>

          <div
            className="d-flex align-items-center gap-2 px-3 py-2 shadow-sm"
            style={{
              borderRadius: "14px",
              background: "#fff",
            }}
          >
            <FaHeart
              style={{
                color: "#198754",
                fontSize: "18px",
              }}
            />

            <span className="fw-bold">
              {favorites.length}
            </span>
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="text-center py-5">
            <div
              className="spinner-border text-success"
              role="status"
            >
              <span className="visually-hidden">
                Loading...
              </span>
            </div>
          </div>
        ) : favorites?.length > 0 ? (
          <div className="row g-3">
            {favorites.map((item) => (
              <div
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                key={item.id}
              >
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    transition: "0.3s",
                  }}
                >
                  {/* IMAGE */}
                  <div
                    style={{
                      height: "180px",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <img
                      src={
                        item.recipe?.imagePath
                          ? `https://upskilling-egypt.com:3006/${item.recipe.imagePath}`
                          : favImg
                      }
                      alt="recipe"
                      className="w-100 h-100"
                      style={{
                        objectFit: "cover",
                      }}
                    />

                    {/* REMOVE FROM FAVORITE */}
                    <div
                      onClick={() =>
                        handleRemoveFavorite(item.id)
                      }
                      className="position-absolute top-0 end-0 m-2 d-flex justify-content-center align-items-center"
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        background: "#fff",
                        boxShadow:
                          "0 2px 10px rgba(0,0,0,0.15)",
                        cursor: "pointer",
                        transition: "0.2s",
                      }}
                    >
                      <FaHeart
                        style={{
                          color: "#198754",
                          fontSize: "16px",
                        }}
                      />
                    </div>
                  </div>

                  {/* BODY */}
                  <div className="card-body d-flex flex-column p-3">
                    {/* TITLE */}
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h6
                        className="fw-bold mb-0 text-truncate"
                        style={{
                          maxWidth: "180px",
                        }}
                      >
                        {item.recipe?.name}
                      </h6>

                      <span className="badge bg-success">
                        ${item.recipe?.price}
                      </span>
                    </div>

                    {/* DESC */}
                    <p
                      className="text-muted small mb-3"
                      style={{
                        minHeight: "48px",
                        fontSize: "14px",
                      }}
                    >
                      {item.recipe?.description?.slice(
                        0,
                        70
                      )}
                      ...
                    </p>

                    {/* TAG */}
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <FaTag
                        style={{
                          color: "#198754",
                          fontSize: "13px",
                        }}
                      />

                      <span
                        className="small text-muted"
                        style={{
                          fontSize: "13px",
                        }}
                      >
                        {item.recipe?.tag?.name ||
                          "No Tag"}
                      </span>
                    </div>

                    {/* CATEGORY */}
                    <div className="mb-2">
                      {item.recipe?.category?.length >
                      0 ? (
                        <div className="d-flex flex-wrap gap-1">
                          {item.recipe.category
                            .slice(0, 2)
                            .map((c) => (
                              <span
                                key={c.id}
                                className="badge rounded-pill text-bg-light border"
                                style={{
                                  fontSize: "11px",
                                }}
                              >
                                {c.name}
                              </span>
                            ))}
                        </div>
                      ) : (
                        <span className="text-muted small">
                          No Category
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </>
  );
}