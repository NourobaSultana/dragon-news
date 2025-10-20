import React from 'react'
import { Navigate } from 'react-router'

export const Home = () => {
  return (
    <div>
        <Navigate to ='/categories/1'></Navigate>
    </div>
  )
}
