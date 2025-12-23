import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const URL= "https://jsonplaceholder.typicode.com/photos"
import {STATUSES} from '../Slices/productSlice'


// export const fetchAlbumData= createAsyncThunk('album/getData', async()=>{
//     const response= await fetch(URL)
//     const data= await response.json()
//     return data
// })


export const fetchAlbumData = createAsyncThunk('album/getData', async (_, { getState }) => {
    const { album } = getState()
    // this code will solve the reloading issue when we revisit the same page
    if (album.data.length > 0) {
        return album.data // Return existing data if available
    }
    const response = await fetch(URL)
    const data = await response.json()
    return data
})
const albumSlice= createSlice({
    name: "album",
    initialState: {
        data: [],
        status: STATUSES.IDLE
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchAlbumData.pending, (state)=>{
            state.status= STATUSES.LOADING
        }).addCase(fetchAlbumData.fulfilled, (state, action)=>{
            state.status= STATUSES.IDLE
            state.data= action.payload
        }).addCase(fetchAlbumData.rejected), (state)=>{
            state.status= STATUSES.ERROR
        }
    }
})

export default albumSlice.reducer