import { useEffect } from "react";

const TawkChat = () => {
  useEffect(() => {
    // Prevent duplicate widget initialization
    if (window.Tawk_API) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");

    script.async = true;
    script.src = "https://embed.tawk.to/6b2b730cb354a8440b473a4d/1kagriq5o";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    script.id = "tawk-to-widget";

    document.body.appendChild(script);

    return () => {
      // Do not remove the script or widget here.
      // MainLayout remains mounted while navigating storefront routes.
    };
  }, []);

  return null;
};

export default TawkChat;
