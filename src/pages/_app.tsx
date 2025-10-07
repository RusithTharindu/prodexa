import "@/styles/globals.css";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";

const RemoteNavbar = dynamic(() => import("product/Navbar"), {
  ssr: false,
  loading: () => <div>Loading navbar...</div>,
});

const RemoteFooter = dynamic(() => import("product/Footer"), {
  ssr: false,
  loading: () => <div>Loading footer...</div>,
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <RemoteNavbar />
      <Component {...pageProps} />
      <RemoteFooter />
    </>
  );
}
