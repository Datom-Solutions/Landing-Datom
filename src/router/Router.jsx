import { useCallback, useEffect, useMemo, useState } from "react";
import { RouterContext, useRouter } from "./useRouter";

const normalize = (path) => {
  const clean = path.replace(/\/+$/, "");
  return clean || "/";
};

function readPath() {
  if (typeof window === "undefined") return "/";
  return normalize(window.location.pathname);
}

export function RouterProvider({ children, initialPath }) {
  const [path, setPath] = useState(() => initialPath ?? readPath());

  useEffect(() => {
    const onPop = () => setPath(readPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === "undefined") return;
    const next = normalize(new URL(to, window.location.href).pathname);
    if (next === readPath()) return;
    window.history.pushState({}, "", next);
    setPath(next);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRouter();

  return (
    <a
      href={to}
      {...props}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        onClick?.(event);
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
