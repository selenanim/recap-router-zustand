import axios from 'axios'
import React from 'react'

const api = axios.create({
    baseURL:"https://dummyjson.com"
})
export default api