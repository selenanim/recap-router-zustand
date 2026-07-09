import { createBrowserRouter } from "react-router";
import MainLayOut from "../layouts/MainLayOut"
import HomePage from "../pages/HomePage";
import ProductPages from "../pages/ProductPages";
import ProfilePage from "../pages/ProfilePage";
import { getOneProduct, getProducts } from "../api/productApi";
import ProductDetail from "../components/ProductDetail";



const router  = createBrowserRouter([
    {
        path: "/",
        Component: MainLayOut,
        children:[
            {
                index: true,
                Component: HomePage
            },
            {
                path:"/product",
                children:[
                    {
                        index: true,
                        Component: ProductPages,
                        loader: getProducts

                    },
                    {
                        path: ":idNumber",
                        Component:ProductDetail,
                        loader: getOneProduct
                    }
                ]
            },
            {
                path:"/profile",
                Component: ProfilePage
            }
        ]
    }
])

export default router 
