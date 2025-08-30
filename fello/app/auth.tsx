import React, { useState } from 'react'
import Login from '@/components/auth/Login'
import Signup from '@/components/auth/Signup'

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true)

  return isLogin ? (
    <Login onSwitchToSignup={() => setIsLogin(false)} />
  ) : (
    <Signup onSwitchToLogin={() => setIsLogin(true)} />
  )
}