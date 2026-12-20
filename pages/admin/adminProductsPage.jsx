
import { Link } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(
    () => {
      const token = localStorage.getItem("token");
      axios.get(import.meta.env.VITE_API_URL + "/products", {
        headers: {
          "Authorization": "Bearer " + token
        }
      }).then(
        (response) => {
          setProducts(response.data);
        }
      ).catch(
        (error) => {
          console.log(error);
        }
      );
    }, []
  );

  return (
    <div className="w-full h-full p-4 md:p-6 bg-slate-50">

    {/* Products Header */}
    <div className="w-full bg-gradient-to-r from-indigo-700 to-indigo-800 rounded-xl px-6 py-7 mb-5 shadow-md">
      <h1 className="text-2xl font-bold text-white">
        Products
      </h1>
    </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse whitespace-nowrap">

            <thead>
              <tr className="bg-slate-100 border-b border-slate-200">
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Image</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">ProductID</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Name</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Price</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Labelled price</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Brand</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Model</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Category</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Availability</th>
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">Stock</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {products.map(
                (item) => (
                  <tr
                    key={item.productID}
                    className="hover:bg-blue-50/60 transition-colors duration-200"
                  >

                    <td className="px-5 py-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2.5 py-1.5 rounded-lg">
                        {item.productID}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-slate-800">
                        {item.name}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-bold text-slate-800">
                      {item.price}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {item.labelledPrice}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-700">
                      {item.brand}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.model}
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg">
                        {item.category}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {item.isAvailable ? (
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          In Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 px-3 py-1.5 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          Out of Stock
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-bold text-slate-800">
                        {item.stock}
                      </span>
                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
