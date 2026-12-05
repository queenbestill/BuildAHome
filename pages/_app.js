import "../styles/globals.css";
import Script from "next/script";
import { ThemeProvider } from "next-themes";

// Google Analytics 4 (property "Build A Home")
const GA_ID = "G-JCJG20ENR9";

const App = ({ Component, pageProps }) => {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      <ThemeProvider>
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
};

export default App;
