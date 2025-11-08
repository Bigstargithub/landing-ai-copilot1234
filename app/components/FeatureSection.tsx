export default function FeatureSection() {
  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: '아이디어 구체화',
      description: '막연한 생각을 명확한 계획으로',
      details: '흩어진 아이디어를 체계적으로 정리하고, 실현 가능한 사업 모델로 구체화합니다. AI가 당신의 생각을 분석하고 핵심 가치를 명확하게 만들어줍니다.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: '시장 검증',
      description: '시간과 비용 낭비 없이 빠른 검증',
      details: '실제 시장에서 통하는지 확인하는 방법을 단계별로 안내합니다. 최소한의 비용으로 고객 반응을 테스트하고, 데이터 기반으로 의사결정하세요.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: '실행 로드맵',
      description: '단계별 구체적인 실행 계획',
      details: '무엇을 언제, 어떻게 해야 하는지 명확한 액션 플랜을 제공합니다. 우선순위가 정해진 체크리스트로 하나씩 실행하며 앞으로 나아가세요.',
    },
  ]

  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            당신이 얻게 될 것들
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            AI 창업 코파일럿과 함께라면 막막함 대신 명확한 방향성을,
            <br className="hidden md:block" />
            불안함 대신 자신감을 얻게 됩니다
          </p>
        </div>

        {/* 기능 카드 */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-gradient-to-br from-blue-50 to-white rounded-2xl border-2 border-blue-100 hover:border-primary-400 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* 아이콘 */}
              <div className="mb-6 text-primary-600 group-hover:text-primary-700 transition-colors">
                {feature.icon}
              </div>

              {/* 제목 */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* 부제목 */}
              <p className="text-lg font-semibold text-primary-700 mb-4">
                {feature.description}
              </p>

              {/* 상세 설명 */}
              <p className="text-gray-600 leading-relaxed">
                {feature.details}
              </p>
            </div>
          ))}
        </div>

        {/* 추가 가치 강조 */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            더 이상 혼자 고민하지 마세요
          </h3>
          <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto">
            수많은 창업자들이 겪었던 시행착오를 학습한 AI가
            당신만을 위한 맞춤형 가이드를 제공합니다
          </p>
        </div>
      </div>
    </section>
  )
}

