import './globals.css'
import AuthBootstrap from '@/components/auth/AuthBootstrap'

export const metadata = {
  title: 'Happi360',
  description: 'Student wellbeing reflection platform',
  icons: { icon: '/Happi360.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen">
        <AuthBootstrap />
        {children}
      </body>
    </html>
  )
}
