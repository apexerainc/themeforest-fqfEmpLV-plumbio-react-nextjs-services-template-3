import {  Inter, Mulish, Raleway } from 'next/font/google'
import { lazy, Suspense } from 'react'
import './globals.css';

import Header from './_components/Header/Header'
import GlobalState from './_context'

const Footer = lazy(() => import('./_components/Footer/Footer'))
const ButtonScrollUp = lazy(() => import('./_components/Common/ButtonScrollUp'))

const inter = Inter({
	subsets: ['latin'],
	weight: ['400', '700', '800'],
	style: ['normal'],
	variable: '--base-font',
	preload: true,
	adjustFontFallback: false,
});
const mulish = Mulish({
	subsets: ['latin'],
	weight: ['800'],
	style: ['normal'],
	variable: '--base-font2',
	preload: true,
	adjustFontFallback: false,
});
const raleway = Raleway({
	subsets: ['latin'],
	weight: ['900'],
	style: ['normal'],
	variable: '--base-font3',
	preload: true,
	adjustFontFallback: false,
});
//Fonts Local Icon
import localFont from 'next/font/local'
const fontIcons = localFont({
	src:"../public/fonts-icon/fonts/font-icon.woff",
	variable: '--font-icons',
	display: 'swap',
	preload: true,
	adjustFontFallback: false,
});
export const metadata = {
  title: 'Rescue Restoration - Professional Disaster Recovery Services in Slidell, LA',
  description: 'Professional restoration services in Slidell, LA. Fire, water, and mold damage restoration. Emergency assistance, home damage restoration, and cleanup services. We work with insurance companies and provide free estimates.'
};
export const viewport = {
	themeColor: '#0c4c93',
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
}
//Script
import Script from 'next/script';
export default function RootLayout({ children }) {
  // #region agent log
  if (typeof window !== 'undefined') { fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'layout.js:57',message:'RootLayout render start',data:{hasInter:!!inter,hasMulish:!!mulish,hasRaleway:!!raleway,hasFontIcons:!!fontIcons},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{}); }
  // #endregion
  return (
    <html lang="en">
      <body 
        className={`${inter.variable} ${mulish.variable} ${raleway.variable} ${fontIcons.variable}`}
        onError={(e) => {
          // #region agent log
          fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'layout.js:60',message:'Body error event',data:{error:String(e)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
          // #endregion
        }}
      >
			<Header />
			<GlobalState>
				{children}
			</GlobalState>
			<Suspense>
				<Footer />
				<ButtonScrollUp />
			</Suspense>
			<Script 
				src="/js/global-main.js" 
				strategy='lazyOnload'
				onError={(e) => {
					// #region agent log
					fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'layout.js:69',message:'Script load error',data:{error:String(e),src:'../js/global-main.js'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
					// #endregion
				}}
				onLoad={() => {
					// #region agent log
					fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'layout.js:69',message:'Script loaded successfully',data:{src:'../js/global-main.js'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
					// #endregion
				}}
			/>
			<Script id="error-handler" strategy="afterInteractive">
				{`
					window.addEventListener('error', function(e) {
						fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'global-error-handler',message:'Global JavaScript error',data:{message:e.message,filename:e.filename,lineno:e.lineno,colno:e.colno,error:String(e.error)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
					});
					window.addEventListener('unhandledrejection', function(e) {
						fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'global-error-handler',message:'Unhandled promise rejection',data:{reason:String(e.reason)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
					});
				`}
			</Script>
      </body>
    </html>
  )
}
