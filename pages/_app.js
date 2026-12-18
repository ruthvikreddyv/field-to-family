import Head from "next/head";
import "../styles/globals.css";
import { CONFIG } from "../lib/config.mjs";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Field to Family — fresh vegetables delivered in Hyderabad</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta
          name="description"
          content="Order farm-fresh vegetables in Hyderabad. Pick what you need and send your order on WhatsApp."
        />
        <meta name="theme-color" content="#2f4a34" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Field to Family - fresh vegetables in Hyderabad" />
        <meta property="og:description" content="Pick your vegetables and send your order on WhatsApp. Delivered fresh to your door." />
        <meta property="og:image" content={CONFIG.siteUrl + "/og.png"} />
        <meta property="og:url" content={CONFIG.siteUrl} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <style>{`a.rr-orbit {
  position:fixed; right:max(16px,env(safe-area-inset-right)); bottom:calc(98px + env(safe-area-inset-bottom)); z-index:99;
  display:grid; place-items:center; width:46px; height:46px; box-sizing:border-box; padding:0; margin:0;
  background:linear-gradient(145deg,#27334a,#09101c); color:white; border:1px solid #ffffffb0; border-radius:50%;
  box-shadow:0 4px 16px #07132638,inset 0 1px 1px #ffffff30; text-decoration:none;
  font:800 16px/1 system-ui,sans-serif; letter-spacing:-1px; pointer-events:auto;
}
a.rr-orbit::before { content:"Portfolio"; position:absolute; right:calc(100% + 9px); top:50%; transform:translate(5px,-50%); opacity:0; pointer-events:none; background:#101929; color:#fff; padding:9px 13px; border-radius:10px; font:600 13px/1.2 system-ui,sans-serif; letter-spacing:normal; box-shadow:0 4px 16px #07132624 }
a.rr-orbit:is(:hover,:focus-visible) { color:white; text-decoration:none; outline:2px solid #63dccc; outline-offset:2px }
a.rr-orbit:is(:hover,:focus-visible)::before { opacity:1; transform:translate(0,-50%) }
@media(prefers-reduced-motion:no-preference){a.rr-orbit::before{transition:opacity .18s,transform .18s}}
`}</style>
<a className="rr-orbit" aria-label="RR — Portfolio" href="https://ruthvik-portfolio-gules.vercel.app/#projects" target="_blank" rel="noopener noreferrer">RR</a>
      <Component {...pageProps} />
    </>
  );
}
