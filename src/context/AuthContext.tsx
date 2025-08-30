/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AuthState } from "../types/auth";
import { firebaseAuth, googleAuthProvider } from "../config/firebase";
import { signInWithPopup, onAuthStateChanged, signOut as firebaseSignOut } from "firebase/auth";

interface AuthContextProps {
    authState: AuthState;
    signWithGoogle: () => Promise<void>
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined)



export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        erro: null,
        loading: false
    })

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
            if (user) {
                setAuthState({
                    user: {
                        uid: user.uid,
                        email: user.email,
                        displayName: user.displayName,
                        photoURL: user.photoURL
                    },
                    erro: null,
                    loading: false
                })
            } else {
                setAuthState({ user: null, erro: null, loading: false })
            }
        }, (error) => {
            console.error("Erro na autenticação!")
            setAuthState({ user: null, erro: error.message, loading: false })
        })

        return () => unsubscribe()

    }, []);

    const signWithGoogle = async (): Promise<void> => {
        setAuthState((prev) => ({ ...prev, loading: true}))

        try {
            await signInWithPopup(firebaseAuth, googleAuthProvider);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro ao logar!"
            setAuthState((prev) => ({ ...prev, loading: false, erro: message }))
        }
    }

    const signOut = async (): Promise<void> => {
        setAuthState((prev) => ({ ...prev, loading: true}))


        try {
            await firebaseSignOut(firebaseAuth)
        } catch (err) {
            const message = err instanceof Error ? err.message : "Erro ao deslogar!"
            setAuthState((prev) => ({ ...prev, loading: false, erro: message }))
        }
    }

    return (
        <AuthContext.Provider value={{ authState, signWithGoogle, signOut }}>
            {children}
        </AuthContext.Provider>

    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth deve ser usado dentro de um AuthProvider")
    }

    return context
}
