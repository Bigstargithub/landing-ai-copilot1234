# AI 창업 코파일럿 랜딩페이지

초보 창업자를 위한 AI 기반 사업 가이드 랜딩페이지입니다.

## 🎯 프로젝트 개요

창업을 준비하는 초보 창업자들이 아이디어부터 검증, 실행까지 명확한 방향을 제시받아 빠르게 시작할 수 있도록 돕는 서비스의 랜딩페이지입니다.

### 주요 특징

- **문제 공감**: 창업 초보자의 막막함에 공감하는 메시지
- **명확한 가치 제안**: AI가 제공하는 구체적인 혜택 제시
- **신뢰 구축**: 검증된 효과와 사용자 후기
- **행동 유도**: Google Sheets 연동 리드 수집 폼

## 🛠 기술 스택

- **프레임워크**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **폰트**: Inter (Google Fonts)
- **배포**: Vercel (권장)

## 📦 설치 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.local.example` 파일을 `.env.local`로 복사하고 Google Sheets URL을 설정합니다:

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 열어 다음 내용을 수정합니다:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

## 🔗 Google Sheets 연동 설정

CTA 섹션의 폼은 Google Sheets와 연동되어 리드 정보를 수집합니다.

### Google Apps Script 설정 방법

1. **Google Sheets 생성**
   - 새 Google Sheets 문서 생성
   - 첫 행에 헤더 추가: `이름`, `이메일`, `전화번호`, `제출시간`

2. **Apps Script 작성**
   - 도구 > Apps Script 메뉴 선택
   - 다음 코드 입력:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.name,
      data.email,
      data.phone || '',
      data.timestamp
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. **배포**
   - 배포 > 새 배포 선택
   - 유형: 웹 앱
   - 액세스 권한: 모든 사용자
   - 배포 후 제공되는 URL을 `.env.local`에 설정

## 📁 프로젝트 구조

```
ai_copilot/
├── app/
│   ├── components/
│   │   ├── HeroSection.tsx      # Hero 섹션 (문제 공감 + 가치 제안)
│   │   ├── FeatureSection.tsx   # 주요 기능 소개
│   │   ├── ProofSection.tsx     # 신뢰 요소 (통계 + 후기)
│   │   └── CTASection.tsx       # 리드 수집 폼
│   ├── layout.tsx               # 전역 레이아웃 및 메타데이터
│   ├── page.tsx                 # 메인 페이지
│   └── globals.css              # 전역 스타일
├── public/
│   └── logo.svg                 # 로고 파일
├── .env.local.example           # 환경변수 템플릿
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 디자인 원칙

### 색상 팔레트

- **Primary**: Blue (#0ea5e9) - 신뢰감과 전문성
- **Accent**: Purple (#d946ef) - 혁신과 창의성
- **Background**: White + Gradient - 깔끔하고 모던한 느낌

### 타이포그래피

- **폰트**: Inter (가독성 높은 Sans-serif)
- **크기**: 모바일 우선, 반응형 텍스트 크기
- **여백**: 충분한 공간으로 집중도 향상

### 사용자 경험

- **단순함**: 한눈에 이해되는 구조
- **명확함**: 각 섹션의 목적이 분명
- **행동 유도**: 하나의 명확한 CTA

## 🚀 배포

### Vercel 배포 (권장)

1. GitHub 저장소에 코드 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 import
3. 환경변수 `NEXT_PUBLIC_GOOGLE_SHEETS_URL` 설정
4. 자동 배포 완료

### 빌드 명령어

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📝 커스터마이징

### 로고 변경

`public/logo.svg` 파일을 교체하세요. SVG 형식 권장 (크기: 200x60px)

### 색상 변경

`tailwind.config.js`에서 primary, accent 색상을 수정하세요.

### 카피 수정

각 컴포넌트 파일에서 텍스트 내용을 직접 수정할 수 있습니다:
- `HeroSection.tsx`: 메인 헤드라인
- `FeatureSection.tsx`: 주요 기능 설명
- `ProofSection.tsx`: 통계 및 후기
- `CTASection.tsx`: 폼 관련 텍스트

## 🔍 SEO 최적화

- 메타 태그 설정 (`app/layout.tsx`)
- 시맨틱 HTML 구조
- 이미지 alt 텍스트
- 반응형 디자인
- 빠른 로딩 속도

## 📄 라이선스

이 프로젝트는 개인 및 상업적 용도로 자유롭게 사용 가능합니다.

## 🤝 기여

버그 리포트나 기능 제안은 이슈로 등록해주세요.

## 📞 문의

프로젝트 관련 문의사항이 있으시면 언제든 연락주세요.

---

**Made with ❤️ for 창업자들**

