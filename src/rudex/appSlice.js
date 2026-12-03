import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

 export const appSlice = createSlice({
    name:"appSlice",
    initialState:{
        firstname:"kolawale",
        lastname:"",
        friends:["kola","umar","doyin","supreme","ope"],
        count:10
    },
    reducers:{
        increaseCount:(state)=>{
            state.count++
        },

        reduceCount:(state)=>{
            state.count--
             state.count--
        },
        increaseCountBy:(state,actions)=>{
            state.count=state.count+actions.payload
        }, 
        addFriends:(state,actions)=>{
            state.friends.push(actions.payload)
        }
    }
 })

export default appSlice.reducer
export const {increaseCount , increaseCountBy,addFriends}=appSlice.actions
export const {reduceCount}=appSlice.actions
