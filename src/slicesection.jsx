import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios'
export let thang=createAsyncThunk("fecthdata",async(_,{rejectWithValue})=>{
  try{
    let posistion=await axios.get('https://jsonplaceholder.typicode.com/posts')
    return posistion.data
  }catch(error){
   return rejectWithValue(error.posistion || error.message)
  }
})


let slice=createSlice({
    name:'fetch',
    initialState:{
        user:[],
        loding:false,
        error:null,

    },
    extraReducers:(builld)=>{
        builld
        .addCase(thang.pending,(state)=>{
         state.loding=true;
         state.error=null
        })
       .addCase(thang.fulfilled,(state,action)=>{
        state.loding=false;
        state.user=action.payload
       })
       .addCase(thang.rejected,(state,action)=>{
        state.loding=false;
        state.error=action.payload
       })
    }
})
// export {thang} slice.actions
export default slice.reducer