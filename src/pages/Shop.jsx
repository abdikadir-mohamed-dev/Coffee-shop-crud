import { useEffect, useState } from "react"

import ProductCard from "../components/ProductCard"
import useProducts from "../hooks/useProducts"

function Shop() {

  const { coffee, loading } = useProducts()

  const [searchTerm, setSearchTerm] = useState("")

  

  const filteredCoffee = coffee.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl font-semibold">Loading...</p>
      </div>
    )
  }

  return (

    <div className="min-h-screen bg-stone-300">

      <div className="flex flex-col md:flex-row">

        <aside className="w-full md:w-1/4 bg-stone-200 p-5">
        <div className="sticky top-24">

          <input
            type="text"
            placeholder="Search coffee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
              w-full
              p-3
              rounded-lg
              mb-5
              border
            "
          />
          

          <h2 className="font-bold text-xl">
            Coffee Menu
          </h2>
          <p className="text-gray-600 mb-4">
            Browse our selection of premium coffees from around the world.
          </p>
          <div className="space-y-2">
            <p className="bg-gray-100 p-3 rounded">
                Espresso 
                </p>
            <p className="bg-gray-100 p-3 rounded">
                Latte
                </p>
            <p className="bg-gray-100 p-3 rounded">
                Cappuccino
                </p>
            <p className="bg-gray-100 p-3 rounded">
                Americano
                </p>
                </div>
          </div>

        </aside>

        <main className="w-full md:w-3/4 p-5">

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-5
          ">
            {filteredCoffee.length > 0 ? (

  filteredCoffee.map((item) => (
    <ProductCard
      key={item.id}
      coffee={item}
    />
  ))

) : (

  <p className="text-xl font-semibold">
     Opps ! sorry,No coffee found.
  </p>

)}
          </div>

        </main>

      </div>

    </div>
  )
}

export default Shop