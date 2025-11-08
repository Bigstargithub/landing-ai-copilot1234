import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI 창업 코파일럿 - 초보 창업자를 위한 AI 기반 사업 가이드',
  description: '창업 초보자가 아이디어부터 검증, 실행까지 명확한 방향을 제시받아 빠르게 시작할 수 있도록 돕는 AI 창업 가이드',
  keywords: ['AI', '창업', '스타트업', '사업 가이드', '창업 코파일럿', '사업 계획'],
  authors: [{ name: 'AI 창업 코파일럿' }],
  openGraph: {
    title: 'AI 창업 코파일럿 - 초보 창업자를 위한 AI 기반 사업 가이드',
    description: '어디서부터 시작해야 할지 막막하신가요? AI가 당신의 창업 여정을 처음부터 끝까지 안내합니다.',
    type: 'website',
    locale: 'ko_KR',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

