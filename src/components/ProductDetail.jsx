import{useLoaderData, useParams} from "react-router"

function ProductDetail() {
    const product = useLoaderData()
    console.log('product', product)
    
  return (
    <div>ProductDetail
        <p>{product.title}</p>
        <img src= {product.thumbnail} alt=""/>
        <p>{product.description}</p>
    </div>
  )
}

export default ProductDetail