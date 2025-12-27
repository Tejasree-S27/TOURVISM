import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  sendEmailVerification
} from 'firebase/auth';
import {doc,setDoc,getDoc } from 'firebase/firestore';
import { auth,db}from'../config/firebase';

const AuthContext=createContext();

export const useAuth=()=>{
  const context=useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider=({ children })=>{
  const [currentUser,setCurrentUser]=useState(null);
  const [userProfile,setUserProfile]=useState(null);
  const [loading,setLoading]=useState(true);

  const signup=async(email,password,userData)=>{
    const userCredential=await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

await sendEmailVerification(userCredential.user);

    await setDoc(doc(db,'users',userCredential.user.uid), {
      email,
      ...userData,
      emailVerified: false,
      createdAt: new Date().toISOString()
    });

    return userCredential;
  };

  const login=async (email,password)=>{
    const userCredential=await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    if (!userCredential.user.emailVerified) {
      await signOut(auth);
      throw new Error('Please verify your email before logging in.');
    }

    return userCredential;
  };

  const logout=()=>{
    return signOut(auth);
  };

  useEffect(()=>{
    const unsubscribe=onAuthStateChanged(auth,async(user)=>{
      setCurrentUser(user);

      if (user) {
        const docRef=doc(db,'users',user.uid);
        const docSnap=await getDoc(docRef);

        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);
  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout
  };
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};