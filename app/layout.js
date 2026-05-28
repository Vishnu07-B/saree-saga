import './globals.css'

export const metadata = {
  title: 'SareeCo — South Indian Sarees',
  description: 'Premium South Indian saree collection — Silk, Cotton, Kanjivaram & more, delivered to your door.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
