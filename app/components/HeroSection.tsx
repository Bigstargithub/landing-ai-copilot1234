import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 via-white to-white px-4 py-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* 로고 */}
        <div className="mb-8 flex justify-center">
          <Image 
            src="/logo.svg" 
            alt="AI 창업 코파일럿 로고" 
            width={280}
            height={84}
            priority
            className="h-auto"
          />
        </div>

        {/* 문제 공감 */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" style={{ lineHeight: '1.25' }}>
          어디서부터 시작해야 할지
          <br />
          <span className="text-primary-600">막막하신가요?</span>
        </h1>

        {/* 가치 제안 */}
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          AI가 당신의 창업 여정을
          <br className="md:hidden" />
          <span className="font-semibold text-primary-700"> 처음부터 끝까지 안내</span>합니다
        </p>

        {/* 서브 카피 */}
        <p className="text-base md:text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          아이디어는 있지만 검증 방법을 모르고, 구체적인 실행 계획이 없어 시간과 비용을 낭비하고 계신가요?
          <br />
          <span className="font-medium text-gray-800">이제 명확한 방향을 얻고 자신감 있게 시작하세요.</span>
        </p>

        {/* CTA 버튼 - 스크롤 유도 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#cta" 
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            지금 시작하기
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a 
            href="#features" 
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary-700 bg-white border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-all duration-200"
          >
            자세히 알아보기
          </a>
        </div>

        {/* 신뢰 요소 힌트 */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>단계별 명확한 가이드</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>시간과 비용 절약</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>실전 검증된 방법론</span>
          </div>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

