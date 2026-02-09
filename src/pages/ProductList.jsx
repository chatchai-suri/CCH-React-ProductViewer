import { useEffect, useState } from "react";
import { Link } from "react-router";

function ProductList() {
  //------ JS area ------
  // State
  const [products, setProducts] = useState([]);

  // Function
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    fetch("https://dummyjson.com/products")
      .then((resp) => resp.json())
      .then((data) => setProducts(data.products));
  };
  console.log(products[0]);

  //------ JSX area ------
  return (
    // const {id, title, category, images: images[0]} = products
    <div className="max-w-xl bg-gray-100 mt-2 mx-auto p-2">
      <h1 className="p-4 pb-2 text-2xl font-bold tracking-wide">
        Products List
      </h1>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {products.map((el) => (
          <li key={el.id} className="list-row">
            <div className="text-4xl font-thin opacity-30 tabular-nums">
              {el.id}
            </div>
            <div>
              <img
                className="size-10 rounded-box"
                src={el.thumbnail}
                alt={el.title}
              />
            </div>
            <div className="list-col-grow">
              <div>{el.title}</div>
              <div className="text-xs uppercase font-semibold opacity-60">
                {el.category}
              </div>
            </div>
            <Link
              to={`/productInfo/${el.id}`}
              className="btn btn-square btn-ghost"
            >
              {" "}
              <svg
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M6 3L20 12 6 21 6 3z"></path>
                </g>
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
