import { Link } from "react-router"
import { useMainStore } from "../store/mainStore"
function NavBar() {
  const name = useMainStore(state=> state.name)
  return (
    <div className="h-20 bg-red-950 text-white">
        <Link to={"/"}>Home</Link>
        <Link to={"/product"}>Product</Link>
        <Link to={"/profile"}>Profile</Link>
        
        </div>
  )
}

export default NavBar