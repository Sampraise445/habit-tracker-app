import React from "react"
import { createContext, useContext } from "react"
import { Models, ID } from "react-native-appwrite"

type AuthContextType = {
  user: Models.User<Models.Preferences> | null
  signUp: (email: string, password: string) => Promise<string | null>
  signIn: (email: string, password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)


export function AuthProvider({ children }: { children: React.ReactNode }) {

  const user = null

  const signIn = async (email: string, password: string) => {
    try {
      await account.create(ID.unique(), email, password)
   
    } catch (error) {}
  }

  const signUp = async (email: string, password: string) => {
    try {
      await account.create(ID.unique(), email, password)
      await signIn(email, password)
      return null
    } catch (error) {
        if (error instanceof Error) {
return error.message
        }
    }
  }

  return (
    <AuthContext.Provider value={{ user, signUp, signIn }}>
      {children}{""}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
