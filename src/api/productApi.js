import api from "./mainApi"

export const getProducts = async() =>{
    try{
        const res = await api.get("/products")
        return res.data.products
    }   catch(error){
        console.log('error', error)
    }   finally {
        console.log("fetch finish")
    }
}
export const getOneProduct = async({params})=>{
    const {idNumber} = params
    console.log('idNumber', idNumber)
    try{

        const res = await api.get(`/products/${idNumber}`)
        return res.data
    }catch(error){
        console.log(error)
    }
}