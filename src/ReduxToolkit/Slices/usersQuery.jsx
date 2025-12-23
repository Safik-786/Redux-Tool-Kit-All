import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const fetchAlbum = createApi({
    reducerPath: "usersApi",  // 
    baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com" }),
    tagTypes: ['Users'],    //value same as providesTags , it is not mandatory but good practice
    endpoints: (builder) => {
        return { 
            getUsers: builder.query({
                query: () => "users",  // API endpoint path (appended to baseUrl)
                providesTags: ['Users'], // When mutations/Updates occur, tagged queries will refetch
            }),
            addUser: builder.mutation({
                query: (newUser) => ({
                    url: 'users',          // API endpoint 
                    method: 'POST',        // HTTP method 
                    body: newUser,         // Request payload (Data from the form to post 
                }),
                // Invalidates the 'Posts' tag to trigger refetch of getPosts 
                invalidatesTags: ['Users'],
            }),
        }
    }
})
console.log("fetchAlbum object from the albumQuery File: ", fetchAlbum)

export const { useGetUsersQuery, useAddUserMutation } = fetchAlbum
console.log("fetchAlbum...", fetchAlbum)
console.log("[fetchAlbum.reducerPath] ==", [fetchAlbum.reducerPath])

export default fetchAlbum.reducer
