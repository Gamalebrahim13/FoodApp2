import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AuthLayoout from "./modules/Shared/components/AuthLayoout/AuthLayoout";
import MasterLayout from "./modules/Shared/components/MasterLayout/MasterLayout";
import NotFound from "./modules/Shared/components/NotFound/NotFound";

import Login from "./modules/Authentication/components/Login/Login";
import Register from "./modules/Authentication/components/Register/Register";
import ForgetPass from "./modules/Authentication/components/ForgetPass/ForgetPass";
import ResetPass from "./modules/Authentication/components/ResetPass/ResetPass";
import VerfiyAccount from "./modules/Authentication/components/VerfiyAccount/VerfiyAccount";

import Dashboard from "./modules/Dashboard/components/Dashboard/Dashboard";
import RecepeData from "./modules/Recipes/components/RecepeData/RecepeData";
import RecepeList from "./modules/Recipes/components/RecepeList/RecepeList";
import RecipeUpdate from "./modules/Recipes/components/RecipeUpdate/RecipeUpdate";

import CategoriesList from "./modules/Categories/components/CategoriesList/CategoriesList";
import UsreList from "./modules/Users/components/UsreList/UsreList";
import FavList from "./modules/Favourites/components/FavList/FavList";

import ProtectedRoute from "./modules/Shared/components/ProtectedRoute/ProtectedRoute";
import { ToastContainer } from "react-toastify";

function App() {
  const routes = createBrowserRouter([

    //  AUTH ROUTES
    {
      path: "",
      element: <AuthLayoout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login /> },
        { path: "login", element: <Login /> },
        { path: "Register", element: <Register /> },
        { path: "ForgetPass", element: <ForgetPass /> },
        { path: "VerifyAccount", element: <VerfiyAccount /> },
        { path: "ResetPass", element: <ResetPass /> },
      ],
    },

    //  DASHBOARD
    {
      path: "dashboard",
      element: (
        <ProtectedRoute>
          <MasterLayout />
        </ProtectedRoute>
      ),
      errorElement: <NotFound />,
      children: [

        //  shared (user + admin)
        { index: true, element: <Dashboard /> },

        {
          path: "RecepeList",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin", "SystemUser"]}>
              <RecepeList />
            </ProtectedRoute>
          ),
        },

        {
          path: "RecepeData",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin", "SystemUser"]}>
              <RecepeData />
            </ProtectedRoute>
          ),
        },

        {
          path: "recipeUpdate/:id",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin"]}>
              <RecipeUpdate />
            </ProtectedRoute>
          ),
        },

        {
          path: "favourites",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin", "SystemUser"]}>
              <FavList />
            </ProtectedRoute>
          ),
        },

        //  ADMIN ONLY
        {
          path: "UsersList",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin"]}>
              <UsreList />
            </ProtectedRoute>
          ),
        },

        {
          path: "CategoriesList",
          element: (
            <ProtectedRoute allowedRoles={["SuperAdmin"]}>
              <CategoriesList />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
      <ToastContainer />
    </>
  );
}

export default App;






// import React, { useEffect, useState, useContext } from "react";
// import Header from "../../../Shared/components/Header/Header";
// import recipeimg from "../../../../assets/imges/recipe.png";

// import { getRecipes } from "../../../../api/module/recipes";
// import {
//   createFavoriteRecipe,
//   deleteFavoriteRecipe,
//   getFavoriteRecipes,
// } from "../../../../api/module/favs";

// import { getTags } from "../../../../api/module/tags";
// import { getCategories } from "../../../../api/module/categories";

// import { Modal, Button } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// import { FaEye, FaHeart } from "react-icons/fa";
// import NoData from "../../../Shared/components/NoData/NoData";
// import { AuthContext } from "../../../../context/Authcontext";

// export default function RecepeList() {
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [totalPages, setTotalPages] = useState(0);
//   const [favoriteRecipes, setFavoriteRecipes] = useState([]);

//   const [tags, setTags] = useState([]);
//   const [categories, setCategories] = useState([]);

//   const { loginData } = useContext(AuthContext);

//   const [filters, setFilters] = useState({
//     name: "",
//     tagId: "",
//     categoryId: "",
//     page: 1,
//   });

//   const [showViewModal, setShowViewModal] = useState(false);
//   const [selectedRecipe, setSelectedRecipe] = useState(null);

//   const navigate = useNavigate();

//   // =========================
//   // GET RECIPES
//   // =========================
// const fetchRecipes = async () => {
//   try {
//     setLoading(true);

//     const res = await getRecipes(
//       4,
//       filters.page,
//       filters.name,
//       filters.tagId,
//       filters.categoryId
//     );

//     setRecipes(res.data);
//     setTotalPages(res.totalNumberOfPages);

//   } catch (error) {
//     console.log(error);
//   } finally {
//     setLoading(false);
//   }
// };
//   // =========================
//   // FAVORITES
//   // =========================
//   const fetchFavorites = async () => {
//     try {
//       const res = await getFavoriteRecipes();
//       const favIds = res.data.map((item) => item.recipe.id);
//       setFavoriteRecipes(favIds);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // =========================
//   // TAGS + CATEGORIES
//   // =========================
//   const fetchTags = async () => {
//     const res = await getTags();
//     setTags(res);
//   };

//   const fetchCategories = async () => {
//     const res = await getCategories();
//     setCategories(res);
//   };

//   useEffect(() => {
//     fetchRecipes();
//   }, [filters]);

//   useEffect(() => {
//     fetchFavorites();
//     fetchTags();
//     fetchCategories();
//   }, []);

//   // =========================
//   // VIEW RECIPE
//   // =========================
//   const handleViewRecipe = (recipe) => {
//     setSelectedRecipe(recipe);
//     setShowViewModal(true);
//   };

//   // =========================
//   // FAVORITE TOGGLE
//   // =========================
//   const toggleFavorite = async (recipeId) => {
//     try {
//       if (favoriteRecipes.includes(recipeId)) {
//         await deleteFavoriteRecipe(recipeId);
//         setFavoriteRecipes((prev) =>
//           prev.filter((id) => id !== recipeId)
//         );
//         toast.success("Removed from favorites");
//       } else {
//         await createFavoriteRecipe({ recipeId });
//         setFavoriteRecipes((prev) => [...prev, recipeId]);
//         toast.success("Added to favorites");
//       }
//     } catch (error) {
//       toast.error("Error updating favorite");
//     }
//   };

//   // =========================
//   // FILTER CHANGE
//   // =========================
//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;

//     setFilters((prev) => ({
//       ...prev,
//       [name]:
//         name === "tagId" || name === "categoryId"
//           ? value ? Number(value) : ""
//           : value,
//       page: 1,
//     }));
//   };

//   return (
//     <>
//       <Header
//         title={"Recipes Items"}
//         description={"You can manage recipes"}
//         imgUrl={recipeimg}
//       />

//       <div className="container-fluid px-2 px-md-4 mt-4">

//         {/* FILTERS */}
//         <div className="row g-2 mb-3">

//           <div className="col-md-4">
//             <input
//               type="text"
//               name="name"
//               value={filters.name}
//               onChange={handleFilterChange}
//               className="form-control"
//               placeholder="Search recipes..."
//             />
//           </div>

//           <div className="col-md-4">
//             <select
//               name="tagId"
//               value={filters.tagId}
//               onChange={handleFilterChange}
//               className="form-control"
//             >
//               <option value="">All Tags</option>
//               {tags?.map((t) => (
//                 <option key={t.id} value={t.id}>
//                   {t.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="col-md-4">
//             <select
//               name="categoryId"
//               value={filters.categoryId}
//               onChange={handleFilterChange}
//               className="form-control"
//             >
//               <option value="">All Categories</option>
//               {categories?.map((c) => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//         </div>

//         {/* TABLE */}
//         {loading ? (
//           <p className="text-center">Loading...</p>
//         ) : recipes.length > 0 ? (
//           <div className="table-responsive">

//             <table className="table text-center align-middle">

//               <thead className="table-light">
//                 <tr>
//                   <th>Name</th>
//                   <th>Image</th>
//                   <th>Price</th>
//                   <th>Description</th>
//                   <th>Tag</th>
//                   <th>Category</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {recipes.map((item) => (
//                   <tr key={item.id}>

//                     <td>{item.name}</td>

//                     <td>
//                       <img
//                         src={`https://upskilling-egypt.com:3006/${item.imagePath}`}
//                         width="50"
//                         height="50"
//                         style={{ objectFit: "cover", borderRadius: "8px" }}
//                         alt=""
//                       />
//                     </td>

//                     <td>{item.price}</td>
//                     <td>{item.description}</td>
//                     <td>{item.tag?.name}</td>

//                     <td>
//                       {item.category?.map((c) => c.name).join(", ")}
//                     </td>

//                     <td>
//                       <FaHeart
//                         onClick={() => toggleFavorite(item.id)}
//                         style={{
//                           cursor: "pointer",
//                           color: favoriteRecipes.includes(item.id)
//                             ? "red"
//                             : "#ccc",
//                           marginRight: "10px",
//                         }}
//                       />

//                       <FaEye
//                         style={{ cursor: "pointer" }}
//                         onClick={() => handleViewRecipe(item)}
//                       />
//                     </td>

//                   </tr>
//                 ))}
//               </tbody>

//             </table>
//              {totalPages > 1 && (
//   <div className="d-flex justify-content-center align-items-center mt-4">

//     <div className="pagination-modern d-flex gap-2 align-items-center">

//       {/* Prev */}
//       <button
//         className="btn btn-light px-3 rounded-pill shadow-sm"
//         disabled={filters.page === 1}
//         onClick={() =>
//           setFilters((prev) => ({
//             ...prev,
//             page: prev.page - 1,
//           }))
//         }
//       >
//         ‹
//       </button>

//       {/* Pages */}
//       {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//         <button
//           key={page}
//           onClick={() =>
//             setFilters((prev) => ({
//               ...prev,
//               page,
//             }))
//           }
//           className={`btn px-3 rounded-pill shadow-sm ${
//             filters.page === page
//               ? "btn-success text-white"
//               : "btn-light"
//           }`}
//           style={{
//             minWidth: "42px",
//             transition: "0.2s",
//           }}
//         >
//           {page}
//         </button>
//       ))}

//       {/* Next */}
//       <button
//         className="btn btn-light px-3 rounded-pill shadow-sm"
//         disabled={filters.page === totalPages}
//         onClick={() =>
//           setFilters((prev) => ({
//             ...prev,
//             page: prev.page + 1,
//           }))
//         }
//       >
//         ›
//       </button>

//     </div>
//   </div>
// )}
            

//           </div>
//         ) : (
//           <NoData />
//         )}

//       </div>

//       {/* ================= VIEW MODAL ================= */}
//       <Modal
//   show={showViewModal}
//   onHide={() => setShowViewModal(false)}
//   centered
//   size="lg"
//   className="recipe-modal"
// >
//   <Modal.Body className="p-0">

//     {selectedRecipe && (
//       <div className="recipe-modal-wrapper">

//         {/* HERO IMAGE */}
//         <div className="recipe-hero">
//           <img
//             src={`https://upskilling-egypt.com:3006/${selectedRecipe.imagePath}`}
//             alt="recipe"
//           />

//           <div className="hero-overlay"></div>

//           <div className="hero-content">
//             <h2>{selectedRecipe.name}</h2>
//             <span className="price-badge">
//               ${selectedRecipe.price}
//             </span>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="recipe-content">

//           {/* DESCRIPTION */}
//           <p className="description">
//             {selectedRecipe.description}
//           </p>

//                 {/* INFO GRID */}
//           <div className="info-grid">

//             <div className="info-card d-flex justify-content-between align-items-center">
//               <span className="label">Price</span>
//               <span className="value price-value">
//                 ${selectedRecipe.price}
//               </span>
//             </div>

//             <div className="info-card d-flex justify-content-between align-items-center">
//               <span className="label">Tag</span>
//               <span className="value">
//                 {selectedRecipe.tag?.name || "No Tag"}
//               </span>
//             </div>

//           </div>
//           {/* CATEGORIES */}
//           <div className="section">
//             <h6>Categories</h6>

//             <div className="badges">
//               {selectedRecipe.category?.length ? (
//                 selectedRecipe.category.map((c) => (
//                   <span key={c.id} className="badge-item">
//                     {c.name}
//                   </span>
//                 ))
//               ) : (
//                 <span className="text-muted">
//                   No Categories
//                 </span>
//               )}
//             </div>
//           </div>

//           {/* FAVORITE BUTTON */}
//           <button
//             className={`favorite-btn ${
//               favoriteRecipes.includes(selectedRecipe.id)
//                 ? "active"
//                 : ""
//             }`}
//             onClick={() =>
//               toggleFavorite(selectedRecipe.id)
//             }
//           >
//             <FaHeart />
//             {favoriteRecipes.includes(selectedRecipe.id)
//               ? "Remove from Favorites"
//               : "Add to Favorites"}
//           </button>

//         </div>

//       </div>
//     )}
//   </Modal.Body>
// </Modal>
//     </>
//   );
// }