import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, type UserRole, getDashboardPath } from '../../context/AuthContext';
import PageLoader from './PageLoader';
import toast from 'react-hot-toast';

interface ProtectedRouteProps {
  children?: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, isAuth, loading } = useAuth();
  const location = useLocation();

  const isRoleUnauthorized = Boolean(
    !loading &&
    isAuth &&
    user?.role &&
    allowedRoles &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  );

  useEffect(() => {
    if (isRoleUnauthorized && user?.role) {
      toast.error(`Access restricted. Redirecting to your ${user.role} portal.`, {
        id: 'rbac-restriction-toast',
      });
    }
  }, [isRoleUnauthorized, user?.role]);

  if (loading) {
    return <PageLoader />;
  }

  if (!isAuth || !user) {
    return <Navigate to="/signup" state={{ from: location }} replace />;
  }

  if (!user.role) {
    return <Navigate to="/signup" replace />;
  }

  if (isRoleUnauthorized) {
    const userWorkspace = getDashboardPath(user.role);
    return <Navigate to={userWorkspace} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
