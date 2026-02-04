"use client"

import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
export default function Page() {
    const { login } = useAuth()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async () => {
        console.log("login clicked")
        login(email, password)
    }
}
return <>
    <input type="text" placeholder="email" onChange={(e) => setEmail(e)} />
    <input type="password" placeholder="password" onChange={(e) => setPassword(e)} />
    <button onClick={() => handleLogin}> Sign in</button >
</>