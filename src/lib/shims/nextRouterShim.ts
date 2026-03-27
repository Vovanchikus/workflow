import { useNavigate, useLocation } from "react-router-dom";

export function useRouter() {
  const navigate = useNavigate();
  const location = useLocation();

  return {
    push: (to: string) => navigate(to),
    replace: (to: string) => navigate(to, { replace: true }),
    back: () => window.history.back(),
    pathname: location.pathname,
    asPath: location.pathname + location.search,
    query: Object.fromEntries(new URLSearchParams(location.search) as any),
  } as any;
}
