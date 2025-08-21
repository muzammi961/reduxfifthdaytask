import {useSelector,useDispatch}  from "react-redux"
import { thang } from "../slicesection";
import {useEffect} from "react"
function Display(){
let {user,loding,error} = useSelector((state)=>(state.data))
let dispatch=useDispatch()

useEffect(()=>{
dispatch(thang())
},[dispatch])






    return(<>  
    {/* <button onClick={()=>dispatch(thang())}>click </button> */}
    {loding && <p>loding</p>}
    {error && <p>error</p>}
    {user.map((j,i)=>(
        <p key={i}>{j.title}</p>
    ))}
     </>)
}
export default Display;