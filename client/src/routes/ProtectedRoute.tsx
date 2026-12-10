import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute({
  allowedRoles = [],
}: {
  allowedRoles?: string[];
}) {
  const role =
    typeof window !== "undefined"
      ? (localStorage.getItem("role") ??
        localStorage.getItem("NumlyVirtual-role"))
      : null;
  const token =
    typeof window !== "undefined"
      ? (localStorage.getItem("token") ?? role)
      : null;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const normalizedRole = role === "customer" ? "user" : role;
  if (
    allowedRoles.length > 0 &&
    (!normalizedRole || !allowedRoles.includes(normalizedRole))
  ) {
    return (
      <Navigate
        to={normalizedRole === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return <Outlet />;
}
