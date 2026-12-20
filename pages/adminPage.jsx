import { Link, Route, Routes } from "react-router-dom";
import AdminProductsPage from "./admin/adminProductsPage";
import AdminAddProducts from "./admin/adminAddProductPage";

export default function AdminPage() {
  return (
    <div className="w-full h-screen flex items-center  bg-accent">
      <div className="w-[300px] h-full text-white ">
        
        <Link to="/admin" className="block py-2 px-4 hover:bg-gray-700">Admin Dashboard</Link>
        <Link to="/admin/products" className="block py-2 px-4 hover:bg-gray-700">Products</Link>
        <Link to="/admin/users" className="block py-2 px-4 hover:bg-gray-700">Users</Link>
        <Link to="/admin/reviews" className="block py-2 px-4 hover:bg-gray-700">Reviews</Link>

      </div>

      <div className="w-[calc(100%-300px)] h-full border-[10px] border-accent bg-[#f4f4f4]  rounded-2xl">
          <Routes>

              <Route path="/" element={<h1>Admin Dashboard</h1>} />
              <Route path="/products" element={<AdminProductsPage />} />
              <Route path="/add-product" element={<AdminAddProducts/>} />
              <Route path="/users" element={<h1>Users</h1>} />
              <Route path="/reviews" element={<h1>Reviews</h1>} />


          </Routes>

      </div>
    </div>
  );
}