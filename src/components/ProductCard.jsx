import { useState } from "react"

function ProductCard({ coffee }) {

  const [editing, setEditing] = useState(false)

  const [newPrice, setNewPrice] = useState(coffee.price)

  function handleDelete() {

    fetch(`http://localhost:3001/coffee/${coffee.id}`, {
      method: "DELETE"
    })
      .then(() => {
        window.location.reload()
      })
  }

  function handleUpdatePrice() {

    fetch(`http://localhost:3001/coffee/${coffee.id}`, {

      method: "PATCH",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        price: Number(newPrice)
      })

    })
      .then(() => {
        setEditing(false)
        window.location.reload()
      })
  }

  return (

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-6
        hover:scale-105
        transition
      "
    >

      <h2 className="text-3xl font-bold mb-3">
        {coffee.name || "Coffee Name"}
      </h2>

      <p className="text-gray-700 mb-4">
        {coffee.description || "No description available"}
      </p>

      <p className="mb-4 text-lg">
        <span className="font-bold">
          Origin:
        </span>{" "}
        {coffee.origin}
      </p>

      {editing ? (

        <div className="mb-4">

          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className="
              border
              border-gray-300
              p-2
              rounded
              w-full
              mb-3
            "
          />

          <button
            onClick={handleUpdatePrice}
            className="
              bg-green-700
              text-white
              px-4
              py-2
              rounded
            "
          >
            Save
          </button>

        </div>

      ) : (

        <p className="text-2xl font-bold text-yellow-700 mb-4">
          ${coffee.price}
        </p>

      )}

      <div className="flex gap-3">

        <button
          onClick={() => setEditing(!editing)}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded
            transition
          "
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded
            transition
          "
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default ProductCard