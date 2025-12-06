# Daiso Shopping - eCommerce Website

Next.js, PostgreSQL, Drizzle ORM, Shadcn UI로 구축된 풀스택 이커머스 웹사이트

## 📋 프로젝트 개요

이 프로젝트는 GitHub repository `basir/next-pg-shadcn-ecommerce`의 Lesson 04-10을 기반으로 구축된 이커머스 플랫폼입니다.

### 구현된 기능 (Lessons 04-10)

- ✅ **Lesson 04**: 웹사이트 레이아웃 (Header, Footer, 커스텀 CSS)
- ✅ **Lesson 05**: 상품 목록 (Product Card, Product List)
- ✅ **Lesson 06**: Drizzle ORM & PostgreSQL 설정
- ✅ **Lesson 07**: 데이터베이스에서 상품 로드
- ✅ **Lesson 09**: 상품 상세 페이지 (이미지 갤러리, 가격 표시)
- ✅ **Lesson 10**: 인증 구현 (Auth.js, 로그인/회원가입)

## 🚀 빠른 시작

자세한 설정 방법은 다음 문서들을 참조하세요:

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - 상세 설정 가이드
- [INSTALL_PACKAGES.md](./INSTALL_PACKAGES.md) - 패키지 설치 가이드
- [IMAGE_SETUP.md](./IMAGE_SETUP.md) - 이미지 준비 가이드

### 기본 설치 단계

1. **패키지 설치**

```bash
npm install
npm install drizzle-orm @vercel/postgres next-auth@beta @auth/drizzle-adapter bcrypt-ts-edge zod drizzle-zod react-hook-form @hookform/resolvers
npm install -D drizzle-kit pg @types/pg @next/env tsx
npx shadcn-ui@latest add button card input label dropdown-menu badge
```

2. **환경 변수 설정**

```bash
cp .env.example .env.local
# .env.local 파일을 편집하여 POSTGRES_URL과 AUTH_SECRET 입력
```

3. **데이터베이스 설정**

```bash
npm run db:push
npm run db:seed
```

4. **개발 서버 실행**

```bash
npm run dev
```

## 🔑 테스트 계정

- **관리자**: admin@example.com / 123456
- **사용자**: jane@example.com / 123456

## 🛠️ 기술 스택

- Next.js 15, TypeScript
- PostgreSQL, Drizzle ORM
- Auth.js, Shadcn UI
- Tailwind CSS, Zod

## 📚 원본 프로젝트

[basir/next-pg-shadcn-ecommerce](https://github.com/basir/next-pg-shadcn-ecommerce)
