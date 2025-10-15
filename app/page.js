"use client"

import React from 'react'
import { UserContext } from './context/UserContext'
import Dashboard from './component/Dashboard'

export default function page() {
  const user = {
    name: 'Test',
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', gap: '20px' }}>
      <div className="" style={{ textAlign: 'center' }}>
        <h1 className="" style={{ fontSize: '40px' }}>UseContext API Quiz</h1>
        <p className="">Implementing useContext to change Username</p>
      </div>
      <UserContext.Provider value={user}>
        <Dashboard />
      </UserContext.Provider>

    </div>
  )
}
