"use client"

import { api } from "@/lib/api"
import { useRouter } from "next/navigation"
import { createContext, useContext, useState, useEffect } from "react"

type AuthContextType = {
    user: any,
    login: (email: string, password: string) => Promise<void>,
    logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any>(null)
    const router = useRouter()

    useEffect(() => {
        const stored = localStorage.getItem("user")
        if (stored) setUser(JSON.parse(stored))
    }, [])

    const login = async (email: string, password: string) => {
        const res = await api("/auth/login", "POST", { email, password })
        console.log("coming here...")
        localStorage.setItem("token", res.token)
        localStorage.setItem("user", JSON.stringify({ role: res.role }))
        setUser({ role: res.role })
        router.push(res.role == "admin" ? "/admin/dashboard" : "/user/dashboard")
    }

    const logout = () => {
        localStorage.clear()
        setUser(null)
        router.push("/login")
    }

    return (<AuthContext.Provider value={{ user, login, logout }}>
        {children}
    </AuthContext.Provider>)

}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("error found")
    }
    return context
}