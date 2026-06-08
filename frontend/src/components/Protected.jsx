import React from 'react'
import { Navigate } from 'react-router-dom'

export const Protected = ({children}) => {
    if(!localStorage.getItem('login')){
        return <Navigate to ="/login" replace/>
    }
  return children
}
