import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import ProductContext from "./context/productContext"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProductContext.Provider value={{}}>
      <App />
    </ProductContext.Provider>
  </React.StrictMode>
)