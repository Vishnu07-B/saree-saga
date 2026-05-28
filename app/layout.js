import './globals.css'

export const metadata = {
  title: 'SareeSaga — Drape Your Story',
  description: 'Premium saree collection — Silk, Cotton, Bridal & Designer sarees delivered to your door.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
