import './globals.css'
import AuthBootstrap from '@/components/auth/AuthBootstrap'
import AppProviders from '@/components/providers/AppProviders'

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
      <body className="min-h-screen font-sans antialiased">
        <AppProviders>
          <AuthBootstrap />
          {children}
        </AppProviders>
      </body>
    </html>
  )
}
