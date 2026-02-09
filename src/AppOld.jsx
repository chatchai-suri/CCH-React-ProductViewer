import { useEffect, useState } from "react"


function App() {
  //------ JS area ------
  // State
  const [products, setProducts] = useState([])

  // Function
  useEffect( ()=> {
    fetchProducts()
  }, [])

  const fetchProducts = () => {
    fetch("https://dummyjson.com/products")
    .then(resp => resp.json())
    .then(data => setProducts(data.products))
  }
  console.log(products)


  
  //------ JSX area ------
  return (
    <div className="app">
     <h1 className="text-3xl text-amber-300">Hello, Papoo!</h1>
     <button className="btn btn-primary">Click Me</button>
    </div>
  )
}

export default App
