import type {Metadata} from 'next';import './globals.css';
export const metadata:Metadata={title:'Institution Gate Management',description:'Visitor, vehicle and item movement recording for schools and organisations.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
