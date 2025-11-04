import React from 'react';
import type {ReactNode} from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../auth/authRoute'; // Make sure this path is correct

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to='/' replace />; // Redirect to login page
  }
  return <>{children}</>;
};

export default ProtectedRoute;
