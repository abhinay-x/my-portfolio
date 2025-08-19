import React, { createContext, useContext, useEffect, useState } from 'react'
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

const FirebaseContext = createContext()

// Firebase configuration - replace with your actual config
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

export function FirebaseProvider({ children }) {
  const [firebase, setFirebase] = useState(null)
  const [db, setDb] = useState(null)
  const [auth, setAuth] = useState(null)
  const [storage, setStorage] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const app = initializeApp(firebaseConfig)
      const firestore = getFirestore(app)
      const authentication = getAuth(app)
      const fileStorage = getStorage(app)
      
      setFirebase(app)
      setDb(firestore)
      setAuth(authentication)
      setStorage(fileStorage)
      setLoading(false)
    } catch (error) {
      console.error('Firebase initialization error:', error)
      setLoading(false)
    }
  }, [])

  return (
    <FirebaseContext.Provider value={{ firebase, db, auth, storage, loading }}>
      {children}
    </FirebaseContext.Provider>
  )
}

export function useFirebase() {
  const context = useContext(FirebaseContext)
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider')
  }
  return context
}
