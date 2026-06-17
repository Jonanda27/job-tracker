import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pelacak Lamaran Kerja',
  description: 'Lacak dan kelola lamaran pekerjaan Anda dengan efisien dan mudah.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
