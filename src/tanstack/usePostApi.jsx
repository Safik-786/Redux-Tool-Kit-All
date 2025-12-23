import {  useQuery } from "@tanstack/react-query"


export const useGetPostApi=(endpoint)=>{
    let token="wefkbwjrhebfk"
    return useQuery({
        queryKey: ["post", endpoint],
        queryFn: async ()=>{
            const response= await fetch(`https://jsonplaceholder.typicode.com/${endpoint}`, {headers: {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${token}`
            }}) 
            const data= response.json()
            return data
        }
    })
}

