import type { Metadata } from 'next';
import { Header, Footer } from '../components/SiteChrome';
import './pragya.css';
import './pragya-v9.css';
export const metadata: Metadata = {title:{default:'Pragya Academy | Technology, English & Professional Skills',template:'%s | Pragya Academy'},description:'Explore technology programmes, English communication training and professional certification pathways at Pragya Academy, Sivakasi.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
