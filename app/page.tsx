import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import ProofSection from './components/ProofSection'
import CTASection from './components/CTASection'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero 섹션 - 문제 공감과 가치 제안 */}
      <HeroSection />

      {/* Feature 섹션 - 사용자가 얻는 이점 */}
      <FeatureSection />

      {/* Proof 섹션 - 신뢰 요소 */}
      <ProofSection />

      {/* CTA 섹션 - Google Sheets 연동 폼 */}
      <CTASection />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* 브랜드 정보 */}
            <div>
              <h3 className="text-white font-bold text-lg mb-3">AI 창업 코파일럿</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                초보 창업자를 위한 AI 기반 사업 가이드.
                명확한 방향성과 자신감을 제공합니다.
              </p>
            </div>

            {/* 빠른 링크 */}
            <div>
              <h4 className="text-white font-semibold mb-3">빠른 링크</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#features" className="hover:text-primary-400 transition-colors">
                    주요 기능
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-primary-400 transition-colors">
                    시작하기
                  </a>
                </li>
              </ul>
            </div>

            {/* 연락처 */}
            <div>
              <h4 className="text-white font-semibold mb-3">문의</h4>
              <p className="text-sm text-gray-400">
                궁금한 점이 있으신가요?
                <br />
                언제든지 연락주세요.
              </p>
            </div>
          </div>

          {/* 저작권 */}
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} AI 창업 코파일럿. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

