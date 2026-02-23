






import { useEffect,useState } from "react";
import { getProducts } from "./Api.js";


function Products(){
    const [products,setProducts] = useState([]);

    useEffect(()=>{
        const fetchData = async ()=>{
            const data = await getProducts();
            setProducts(data);
        };

        fetchData();
    },[]);

    return (
        <div>
            <h2> Products</h2>
            {products.map((product)=>(
                <div key={product._id}>
                 <h2> Model: {product.name}</h2>
                 <h3> Price : {product.price}</h3>   
                 <h4> Price : {product.description}</h4>
                </div>
            ))}
        </div>
    )
}

export default Products; 