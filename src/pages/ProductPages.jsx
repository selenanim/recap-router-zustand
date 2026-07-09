import { useLoaderData } from "react-router"
import ProductCard from "../components/ProductCard"

function ProductPages() {

    const output = useLoaderData()
    console.log('output', output)
    return(
        <div className="grid grid-cols-2">
            {output?.map((product, i)=> (
                <ProductCard key={i} data={product}/>
            ))}
        </div>
    )
}

export default ProductPages