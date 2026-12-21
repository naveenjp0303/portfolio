import './globals.css'
const url = 'https://naveenjp.vercel.app'
const title = 'Naveen JP | AI, IoT & Embedded Systems'
const description = 'Naveen JP’s engineering portfolio: computer vision, embedded systems, data analytics and AI-assisted products.'
export const metadata = { metadataBase:new URL(url), title, description, alternates:{canonical:'/'}, openGraph:{title,description,type:'website',url:'/',images:['/og.jpeg']} }
export const viewport = {themeColor:'#10121b'}
export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>
}
