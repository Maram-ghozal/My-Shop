import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { Toaster } from "react-hot-toast";
import Layout from "../components/Layout";
import { CartProvider } from "../context/CartContext";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isErrorPage = router.pathname === "/404" || router.pathname === "/500" || router.pathname === "/_error";

  return (
    <CartProvider>
      <Layout hideNav={isErrorPage}>
        <Component {...pageProps} />
      </Layout>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fff",
            color: "#1a0a12",
            border: "1px solid rgba(244,63,122,0.2)",
            borderRadius: 14,
            fontSize: 14,
            fontFamily: "Outfit, sans-serif",
            boxShadow: "0 8px 32px rgba(244,63,122,0.15)",
          },
          success: { iconTheme: { primary: "#f43f7a", secondary: "#fff" } },
          error:   { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />
    </CartProvider>
  );
}
