import { useId, useRef, useState } from "react"

function ProductForm() {

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [origin, setOrigin] = useState("")
  const [price, setPrice] = useState("")

  const inputRef = useRef()

  const nameId = useId()
  const descriptionId = useId()
  const originId = useId()
  const priceId = useId()

  function handleSubmit(e) {
    e.preventDefault()

    const newCoffee = {
      name,
      description,
      origin,
      price: Number(price)
    }

    fetch("http://localhost:3001/coffee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newCoffee)
    })
      .then((response) => response.json())
      .then(() => {

        alert("Coffee added successfully!")

        setName("")
        setDescription("")
        setOrigin("")
        setPrice("")

        inputRef.current.focus()
      })
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="
        bg-stone-800/90
        p-8
        rounded-lg
        shadow-lg
        w-full
        max-w-md
        text-white
      "
    >

      <h2 className="text-3xl font-bold mb-6 text-center">
        Add Coffee
      </h2>

      <div className="mb-4">

        <label
          htmlFor={nameId}
          className="block mb-2"
        >
          Coffee Name
        </label>

        <input type="text"
          id={nameId}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="
  w-full
  p-3
  rounded
  bg-white
  text-black
  border
  border-gray-300
  outline-none
  focus:ring-2
  focus:ring-yellow-600
"
        />

      </div>

      <div className="mb-4">

        <label
          htmlFor={descriptionId}
          className="block mb-2"
        >
          Description
        </label>

        <input
          id={descriptionId}
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="
  w-full
  p-3
  rounded
  bg-white
  text-black
  border
  border-gray-300
  outline-none
  focus:ring-2
  focus:ring-yellow-600
"
        />

      </div>

      <div className="mb-4">

        <label
          htmlFor={originId}
          className="block mb-2"
        >
          Origin
        </label>

        <input
          id={originId}
          type="text"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          required
          className="
  w-full
  p-3
  rounded
  bg-white
  text-black
  border
  border-gray-300
  outline-none
  focus:ring-2
  focus:ring-yellow-600
"
        />

      </div>

      <div className="mb-6">

        <label
          htmlFor={priceId}
          className="block mb-2"
        >
          Price
        </label>

        <input
          id={priceId}
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          className="
  w-full
  p-3
  rounded
  bg-white
  text-black
  border
  border-gray-300
  outline-none
  focus:ring-2
  focus:ring-yellow-600
"
        />

      </div>

      <button
        type="submit"
        className="
          bg-yellow-700
          hover:bg-yellow-800
          transition
          px-5
          py-3
          rounded-lg
          w-full
        "
      >
        Submit
      </button>

    </form>
  )
}

export default ProductForm