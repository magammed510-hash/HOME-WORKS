import { Libre_Franklin } from 'next/font/google'
import './globals.css'

const font = Libre_Franklin({
  subsets: ['cyrillic', 'cyrillic-ext', 'latin'],
  variable: '--font-libre',
})

export const metadata = {
  title: 'Муҳаммадҷон, веб-барномасоз',
  description: 'Партфолиои Муҳаммадҷон: сайтҳое, ки дар телефон сохта шудаанд.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="tg" className={font.variable}>
      <body>{children}</body>
    </html>
  )
}
