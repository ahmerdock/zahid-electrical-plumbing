import { useEffect, useRef } from "react";

export default function useMobileDrawer() {
  const drawerRef = useRef<HTMLDialogElement>(null);

  // An open modal hidden by the desktop breakpoint would leave the page unclickable.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) drawerRef.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return {
    drawerRef,
    open: () => drawerRef.current?.showModal(),
    close: () => drawerRef.current?.close(),
  };
}
