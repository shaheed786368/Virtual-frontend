import React, { useState } from "react";
import { Link } from "react-router-dom";

const WishList = () => {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      location: "Downtown District, City Center",
      price: 1299,
      currency: "$",
      period: "month",
      category: "Apartment",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Beautiful Family House",
      location: "Green Valley, Suburban Hills",
      price: 2500,
      currency: "$",
      period: "month",
      category: "House",
      image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    },
    {
      id: 3,
      title: "BMW 3 Series Sedan",
      location: "City Car Rental Hub",
      price: 89,
      currency: "$",
      period: "day",
      category: "Car",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Electric Mountain Bike",
      location: "Adventure Sports Center",
      price: 35,
      currency: "$",
      period: "day",
      category: "Bike",
      image: "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg",
    },
  ]);

  const removeItem = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto min-h-screen dark:bg-gray-900 dark:text-gray-100">
      {/* EMPTY STATE */}
      {wishlist.length === 0 && (
        <div className="text-center py-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076504.png"
            className="w-32 mx-auto opacity-70"
            alt="Empty"
          />
          <h2 className="text-xl font-semibold mt-4">Your wishlist is empty</h2>
          <p className="text-gray-500 mt-1">
            Explore listings and add your favourites!
          </p>

          <Link to="/products">
            <button className="mt-4 px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
              Explore
            </button>
          </Link>
        </div>
      )}

      {/* LISTED ITEMS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md border dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all"
          >
            <img
              src={item.image}
              className="h-48 w-full object-cover"
              alt={item.title}
            />

            <div className="p-4">
              {/* CATEGORY */}
              <span className="inline-block text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 mb-2">
                {item.category}
              </span>

              <h2 className="text-lg font-semibold">{item.title}</h2>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                {item.location}
              </p>

              <p className="text-xl font-bold mt-2">
                {item.currency}
                {item.price}
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  /{item.period}
                </span>
              </p>

              <div className="flex justify-between items-center mt-4">
                <Link to={`/products?id=${item.id}`}>
                  <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition">
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() => removeItem(item.id)}
                  className="px-3 py-2 text-sm bg-red-100 text-red-600 rounded-lg hover:bg-red-200 dark:bg-red-900 dark:text-red-200 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishList;
