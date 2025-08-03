import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abdramane Doumbia - Portfolio',
  description: 'Professional portfolio showcasing data science, GIS, and cloud expertise',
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