"use client"

import { useState, useEffect } from "react"
import { Search, Menu, ChevronRight } from "lucide-react"

export default function MenuHomePage() {
  const [selectedCategory, setSelectedCategory] = useState("hot")
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch menu items dari backend Anda
    const fetchMenuItems = async () => {
      try {
        setLoading(true)
        // Sesuaikan URL endpoint dengan backend Anda
        const response = await fetch("/api/menu-items")
        if (!response.ok) throw new Error("Failed to fetch menu items")
        const data = await response.json()
        setMenuItems(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error("Error fetching menu:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItems()
  }, [])

  // Filter items berdasarkan kategori yang dipilih
  const filteredItems = menuItems.filter((item) => item.category === selectedCategory)

  const handleAddToCart = (itemId) => {
    // Logic untuk menambah ke keranjang
    console.log("Added to cart:", itemId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Menu</h1>
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Featured Banner */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="w-full h-40 sm:h-48 bg-gray-300 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <svg className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Coffee Shop Info */}
      <div className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
        <div className="bg-white border-2 border-gray-300 rounded-2xl p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:shadow-md transition">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">KOPI BOEDAJA</h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">Buka hari ini 00.00 - 23.59</p>
          </div>
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
        </div>
      </div>

      {/* Table Number */}
      <div className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 sm:py-4 rounded-lg transition text-sm sm:text-base">
          Nomor Meja: Lantai 1 - 28
        </button>
      </div>

      {/* Category Filter */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
          <button className="p-2 hover:bg-gray-200 rounded transition lg:hidden">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex gap-3 sm:gap-4 overflow-x-auto flex-1 pb-2">
            <button
              onClick={() => setSelectedCategory("hot")}
              className={`px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base font-medium whitespace-nowrap transition ${
                selectedCategory === "hot"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              ☕ Hot Series
            </button>
            <button
              onClick={() => setSelectedCategory("cold")}
              className={`px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base font-medium whitespace-nowrap transition ${
                selectedCategory === "cold"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              🧊 Cold Series
            </button>
            <button
              onClick={() => setSelectedCategory("small")}
              className={`px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base font-medium whitespace-nowrap transition ${
                selectedCategory === "small"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              😋 Small Bite
            </button>
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-12">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin">
                <div className="w-8 h-8 border-4 border-gray-300 border-t-green-600 rounded-full"></div>
              </div>
              <p className="mt-2 text-gray-600">Loading menu...</p>
            </div>
          </div>
        )}

        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">Error: {error}</div>}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada menu untuk kategori ini</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100"
              >
                {/* Product Image */}
                <div className="w-full aspect-square bg-gray-200 flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition"
                    />
                  ) : (
                    <svg className="w-16 h-16 sm:w-20 sm:h-20 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                    </svg>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 line-clamp-2">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-1">{item.description}</p>

                  {/* Price */}
                  <div className="mt-3 sm:mt-4">
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      Rp{item.price?.toLocaleString("id-ID") || "0"}
                    </p>
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={() => handleAddToCart(item.id)}
                    className="w-full mt-3 sm:mt-4 px-3 sm:px-4 py-2 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition text-sm sm:text-base"
                  >
                    Tambahkan
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
