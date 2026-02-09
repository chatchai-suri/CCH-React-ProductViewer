import { BrowserRouter, Routes, Route} from "react-router"
import Layout from "../components/Layout"
import ProductList from "../pages/ProductList"
import ProductInfo from "../pages/ProductInfo"

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<h1>Home</h1>} />
          <Route path="productList" element={<ProductList />} />
          <Route path="productInfo/:id" element={<ProductInfo />} />
        </Route>
        <Route path="*" element={<h1>404 not found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter