import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

function ProductInfo() {
  //------ JS area ------
  const { id } = useParams();
  const navigate = useNavigate()

  // state
  const [info, setInfo] = useState({});
  const [isLoading, setIsLoading] = useState(true)

  // function
  useEffect(() => {
    if (id) {
      fetchProductInfo(id);
    }
  }, [id]);

  const fetchProductInfo = (productId) => {
    // set true for spinner every time, when start fetching
    setIsLoading(true)
    
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((resp) => resp.json())
      .then((data) => {
        if(data && data.id) {
          setInfo(data)
        } else {
          console.error("Product information not found", data.message)
          alert("Product Information not found")
          navigate("/productList")
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err)
        alert("Error Networking")
      })
      .finally(() => {
        setIsLoading(false)
      })
  };
  console.log("ProductInfo", info);

  //----- JSX early return ------
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        {/* ใช้ Spinner ของ daisyUI */}
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="text-gray-500 animate-pulse">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  //------ JSX area ------
  return (
    <div className="max-w-md mt-4 mx-auto bg-gray-100 flex justify-center p-4">
      {info.images && (
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img
              src={info.images[0]}
              alt={info.title}
              className="rounded-xl object-contain h-48"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{info.title}</h2>
            <p>{info.description}</p>
            <div className="card-actions justify-between">
              <button className="btn btn-accent" >฿{info.price}</button>
              <button className="btn btn-primary" onClick={()=>navigate("/productList")}>Return Product List</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductInfo;
