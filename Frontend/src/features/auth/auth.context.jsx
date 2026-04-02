import {createContext, useState} from "react"


export const AuthContext= createContext()//Global data container

export const AuthProvider= ({ children}) => {
    const [user, setUser]= useState(null)
    const [loading, setLoading]= useState(true)

    

    return(
        <AuthContext.Provider value={{user, setUser, loading, setLoading}} >
            {children}
        </AuthContext.Provider>//It makes data available to all child component
    )
}