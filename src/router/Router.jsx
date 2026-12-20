import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RouterContext, useRouter } from "./useRouter";

const normalize = (path) => {
  const clean = path.replace(/\/+$/, "");
  return clean || "/";
};

const isArabicPathname = (pathname) =>
  pathname === "/ar" || pathname.startsWith("/ar/");

export function RouterProvider({ children, initialPath, initialLang }) {
  const isArabic =
    initialLang === "ar" ||
    (typeof window !== "undefined" &&
      (window.__DATOM_LANG__ === "ar" || isArabicPathname(window.location.pathname)));
  const prefix = isArabic ? "/ar" : "";

  const readPath = useCallback(() => {
    if (typeof window === "undefined") return "/";
    let current = normalize(window.location.pathname);
    if (prefix && isArabicPathname(current)) current = normalize(current.slice(3));
    return current || "/";
  }, [prefix]);

  const [path, setPath] = useState(() => initialPath ?? readPath());
  const [navType, setNavType] = useState("init");
  const scrollPositionsRef = useRef(new Map());

  // Disable browser's native scroll jump during SPA popstate; we restore explicitly.
  useEffect(() => {
    if (typeof window === "undefined" || !("scrollRestoration" in window.history)) {
      return undefined;
    }
    const prev = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = prev;
    };
  }, []);

  useEffect(() => {
    const onPop = () => {
      setNavType("pop");
      setPath(readPath());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [readPath]);

  const saveScroll = useCallback((key, y) => {
    scrollPositionsRef.current.set(key, y);
  }, []);

  const getSavedScroll = useCallback((key) => {
    return scrollPositionsRef.current.get(key) ?? 0;
  }, []);

  const navigate = useCallback(
    (to) => {
      if (typeof window === "undefined") return;
      const url = new URL(to, window.location.href);
      const next = normalize(url.pathname.replace(/^\/ar(?=\/|$)/, ""));
      const current = readPath();
      if (next === current && !url.hash) return;
      if (next === current && url.hash) {
        window.history.pushState({}, "", `${prefix}${next}${url.hash}`);
        setNavType("hash");
        return;
      }
      window.history.pushState({}, "", `${prefix}${next === "/" ? "/" : `${next}/`}${url.hash}`);
      setNavType("push");
      setPath(next);
    },
    [prefix, readPath]
  );

  const value = useMemo(
    () => ({ path, navigate, prefix, navType, saveScroll, getSavedScroll }),
    [path, navigate, prefix, navType, saveScroll, getSavedScroll]
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate, prefix } = useRouter();
  const isInternal = to.startsWith("/") && !to.startsWith("//");
  const href = isInternal ? `${prefix}${to === "/" ? "/" : to}` : to;

  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        if (
          !isInternal ||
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
