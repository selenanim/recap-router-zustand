import {Link} from "react-router"
function ProductCard(props) {
    const{title, thumbnail, id} = props.data
    const defaulImg = "hhttps://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
  return (
    <div className="w-60 bg-yellow-200 rounded-2xl p-2 m-2">
        <Link to={`/product/${id}`}><img className="w-60" src={thumbnail || defaulImg} alt=""/></Link>
        <p className='text-center'>{title || "n/a"}</p>
    </div>
  )
}

export default ProductCard