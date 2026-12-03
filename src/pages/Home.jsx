import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addFriends, increaseCount, increaseCountBy, reduceCount} from '../rudex/appSlice'

const Home = () => {
  const [number, setnumber] = useState(0)
  const count = useSelector(state=>state.app.count);
  const dispatch=useDispatch() 
  const [friend, setfriend] = useState("")
  return (
    <>
   <div>
    <input type="number" placeholder='Increase number'  onChange={(e)=>setnumber(e.target.value)}/>
    <input type="text" placeholder='view friend'  onChange={(e)=>setfriend(e.target.value)}/>
    <h1>{count}</h1>
    Home my home,when shall i see my home 
    <div>
      <button className='btn btn-dark' onClick={()=>dispatch(increaseCount())}>+</button>
      <button className='btn btn-dark' onClick={()=>dispatch(reduceCount())}>-</button>
       <button className='btn btn-dark' onClick={()=>dispatch(increaseCountBy(Number(number)))}>{number}</button>
        <button className='btn btn-dark' onClick={()=>dispatch(addFriends(friend))}>+{}</button>
    </div>
   </div>
    </>
  )
}

export default Home
