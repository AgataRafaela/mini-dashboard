import { BankingProvider } from '@/context/BankingContext'
import '@/styles/globals.scss'

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
      </head>
      <body>
        <BankingProvider>{children}</BankingProvider>
      </body>
    </html>
  )
}

