function Home() {
  return (
    <div
      className="
        h-[90vh]
        bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop')]
        bg-cover
        bg-center
        flex
        items-center
        justify-center
      "
    >

      <div className="bg-black/50 p-10 rounded-lg text-center text-white">

        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Coffee R Us
        </h1>

        <p className="text-xl md:text-2xl">
          The go to store for your coffee needs
        </p>

      </div>

    </div>
  )
}

export default Home