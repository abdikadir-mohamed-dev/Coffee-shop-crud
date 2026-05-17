import { useEffect, useState } from "react"

function useProducts() {

  const [coffee, setCoffee] = useState([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch("http://localhost:3001/coffee")
      .then((response) => response.json())
      .then((data) => {

        setCoffee(data)

        setLoading(false)
      })

  }, [])

  return {
    coffee,
    loading
  }
}

export default useProducts