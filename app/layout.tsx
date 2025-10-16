import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Google Ads OAuth Integration',
  description: 'Connect your Google Ads account using OAuth 2.0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
