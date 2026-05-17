import ProductForm from "../components/ProductForm"

function Admin() {
  return (

    <div
      className="
        min-h-screen
        bg-[url('https://images.unsplash.com/photo-1531752074002-abf991376d04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvZmZlZSUyMGFlc3RoZXRpY3xlbnwwfHwwfHx8MA%3D%3D')]
        bg-cover
        bg-center
        flex
        items-center
        justify-center
        p-5
      "
    >

      <ProductForm />

    </div>
  )
}

export default Admin