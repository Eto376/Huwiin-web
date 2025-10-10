import './globals.css'
import { Inter } from 'next/font/google'
import BookshelfHeader from './components/BookshelfHeader'
import Footer from '../footer/page'
import { LanguageProvider } from './languageContext'
import { ThemeProvider } from './themeContext/page'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Bookshelf Flip Website',
  description: 'Bookshelf style website with book flip animations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap with both providers */}
        <ThemeProvider>
          <LanguageProvider>
            <BookshelfHeader />
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
