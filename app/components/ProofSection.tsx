export default function ProofSection() {
  const stats = [
    {
      number: '3배',
      label: '더 빠른 사업 검증',
      description: '체계적인 프로세스로 시행착오 최소화',
    },
    {
      number: '70%',
      label: '시간 절약',
      description: 'AI 가이드로 불필요한 단계 제거',
    },
    {
      number: '100%',
      label: '맞춤형 로드맵',
      description: '당신의 상황에 최적화된 계획',
    },
  ]

  const testimonials = [
    {
      text: '어디서부터 시작해야 할지 막막했는데, 단계별로 명확하게 알려줘서 자신감이 생겼어요.',
      author: '김창업',
      role: '온라인 쇼핑몰 준비 중',
    },
    {
      text: '시장 검증을 어떻게 해야 할지 몰랐는데, 구체적인 방법을 배워서 바로 실행할 수 있었습니다.',
      author: '이스타트',
      role: 'SaaS 스타트업 창업자',
    },
    {
      text: '혼자 고민하며 시간을 낭비했던 게 아까워요. 진작 이런 가이드가 있었다면 좋았을 텐데.',
      author: '박비즈',
      role: '컨설팅 사업 운영 중',
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* 통계 섹션 */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            검증된 효과
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl md:text-6xl font-bold text-primary-600 mb-3">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-gray-900 mb-2">
                  {stat.label}
                </div>
                <div className="text-gray-600">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 후기 섹션 */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            먼저 시작한 분들의 이야기
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            막막함에서 벗어나 명확한 방향을 찾은 창업자들
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-primary-500"
              >
                {/* 인용 아이콘 */}
                <svg 
                  className="w-8 h-8 text-primary-300 mb-4" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                {/* 후기 내용 */}
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {testimonial.text}
                </p>

                {/* 작성자 정보 */}
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 신뢰 강화 메시지 */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary-100 text-primary-800 rounded-full font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>실전 검증된 방법론 기반</span>
          </div>
        </div>
      </div>
    </section>
  )
}

