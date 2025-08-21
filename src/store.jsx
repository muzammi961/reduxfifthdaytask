import {configureStore} from "@reduxjs/toolkit"
import slicRed from "./slicesection"
let store=configureStore({
    reducer:{
        data:slicRed
    }
})
export default store;