import React from 'react'
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export default function ProtectedRoute({ children }) {
    const {user} = useAuth();
    if(!user){
        return <Navigate to="/login" replace />;
    }
    return children;
}