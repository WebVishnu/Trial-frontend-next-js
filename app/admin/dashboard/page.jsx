"use client"

import { useAuth } from "../../context/AuthContext"
export default function Page() {
    const { logout } = useAuth()
    return <>
        <button onClick={() => login(email, password)} >log out</button>
    </>
}