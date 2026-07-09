import { create } from "zustand"
import { persist } from "zustand/middleware"


export const useMainStore = create(persist(
    (set, get)=>({
        name: "Alan Jiang",
        num1: 10,
        num2: 20,
        result: 0,
        sum: ()=>{
            set({result: get().num1 + get().num2 })
        }
    }
),
{
    name: "mainStorage"
}

    
))

