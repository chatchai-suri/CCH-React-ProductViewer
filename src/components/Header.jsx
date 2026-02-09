import { useLocation, useNavigate } from "react-router"

function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  return (
    <div className="flex justify-between px-4 py-2 ">
      <h1>Product Viewer</h1>
      <div>
        <p>Current path: {location.pathname} </p>
        <button className="btn btn-accent" onClick={()=>navigate("/")}>Home</button>
      </div>
    </div>
  )
}

export default Header