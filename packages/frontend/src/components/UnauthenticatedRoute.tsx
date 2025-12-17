import type { ReactElement } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "../lib/contextLib";

interface Props {
  children: ReactElement;
}

export default function UnauthenticatedRoute({ children }: Props) {
  const { isAuthenticated } = useAppContext();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get("redirect");

  if (isAuthenticated) {
    return <Navigate to={redirect || "/"} replace />;
  }

  return children;
}
