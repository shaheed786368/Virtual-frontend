import React, { useEffect, useState } from "react";
import AdRow from "../../components/seller/AdRow";

const SellerListings = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

  // ⭐ IMPROVED SAMPLE DATA (w/ explicit "status")
  const sampleProducts = [
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      location: "Downtown District, City Center",
      price: 1299,
      currency: "$",
      period: "month",
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
      ],
      category: "Apartment",
      description: "Modern luxury apartment with stunning city views.",
      bookings: [],
      status: "active",
    },
    {
      id: 2,
      title: "Beautiful Family House",
      location: "Suburban Hills, Green Valley",
      price: 2500,
      currency: "$",
      period: "month",
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      ],
      category: "House",
      description: "Spacious family home with garden and comfort.",
      bookings: [],
      status: "pending",
    },
    {
      id: 3,
      title: "BMW 3 Series Sedan",
      location: "City Car Rental Hub",
      price: 89,
      currency: "$",
      period: "day",
      images: [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
      ],
      category: "Car",
      description: "Premium BMW sedan perfect for business trips.",
      bookings: [
        {
          user: "Rahul Sharma",
          from: "2025-01-01",
          to: "2025-01-04",
          status: "Confirmed",
        },
      ],
      status: "active",
    },
    {
      id: 4,
      title: "Electric Mountain Bike",
      location: "Adventure Sports Center",
      price: 35,
      currency: "$",
      period: "day",
      images: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
      ],
      category: "Bike",
      description: "High-performance electric mountain bike.",
      bookings: [],
      status: "inactive", // ⭐ ONE INACTIVE LISTING
    },
  ];

  useEffect(() => {
    setListings(sampleProducts);
  }, []);

  // ⭐ SORT LOGIC (Improved)
  const sortListings = (data) => {
    switch (sortBy) {
      case "price-low":
        return [...data].sort((a, b) => a.price - b.price);

      case "price-high":
        return [...data].sort((a, b) => b.price - a.price);

      case "az":
        return [...data].sort((a, b) => a.title.localeCompare(b.title));

      case "za":
        return [...data].sort((a, b) => b.title.localeCompare(a.title));

      default:
        return data; // latest
    }
  };

  // ⭐ FILTERING PIPELINE
  const filteredListings = sortListings(
    listings.filter((item) => {
      // search (title + location)
      if (
        search &&
        !(
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.location.toLowerCase().includes(search.toLowerCase())
        )
      ) {
        return false;
      }

      // category
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }

      // status
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }

      return true;
    })
  );

  return (
    <div className="max-w-6xl mx-auto px-4 pb-10">
      <h1 className="text-3xl font-bold mt-4 mb-8">Manage Listings</h1>

      {/* 🔍 Search + Sort */}
      <div className="hidden md:flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search by title or location..."
          className="border px-4 py-2 rounded-lg w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-lg text-gray-700"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="latest">Sort: Latest</option>
          <option value="price-low">Price: Low → High</option>
          <option value="price-high">Price: High → Low</option>
          <option value="az">A → Z</option>
          <option value="za">Z → A</option>
        </select>
      </div>

      {/* 🔍 Mobile Search */}
      <div className="md:hidden mb-6">
        <input
          type="text"
          placeholder="Search listings..."
          className="border px-4 py-2 rounded-lg w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 🏷 Category Filter */}
      <h2 className="text-gray-700 font-semibold mb-2 hidden md:block">
        Category
      </h2>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 mb-6">
        {["all", "Apartment", "House", "Car", "Bike"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded-full border whitespace-nowrap ${
              categoryFilter === cat
                ? "bg-blue-100 border-blue-500 text-blue-700 shadow"
                : "bg-white border-gray-300"
            }`}
          >
            {cat === "all" ? "All Categories" : cat}
          </button>
        ))}
      </div>

      {/* 📌 Status Filter */}
      <h2 className="text-gray-700 font-semibold mb-2 hidden md:block">
        Status
      </h2>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 mb-6">
        {[
          { key: "all", label: "All" },
          { key: "active", label: "Active" },
          { key: "pending", label: "Pending" },
          { key: "inactive", label: "Inactive" },
        ].map((opt) => (
          <button
            key={opt.key}
            onClick={() => setStatusFilter(opt.key)}
            className={`px-4 py-2 rounded-full border whitespace-nowrap ${
              statusFilter === opt.key
                ? "bg-blue-100 border-blue-500 text-blue-700 shadow"
                : "bg-white border-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* 📦 LISTINGS */}
      <div className="flex flex-col gap-5 pb-10">
        {filteredListings.map((listing) => (
          <AdRow key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
};

export default SellerListings;
