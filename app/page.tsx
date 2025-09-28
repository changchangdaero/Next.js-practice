// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import AcmeLogo from './ui/acme-logo';
import styles from './ui/home.module.css';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      {/* 파란 헤더 + 로고 */}
      <div className="rounded-lg bg-blue-500 p-4">
        <AcmeLogo />
      </div>

      {/* 히어로 섹션 */}
      <div className="mt-6 grid grid-cols-1 gap-6 rounded-lg bg-gray-50 p-6 md:grid-cols-2">
        {/* 왼쪽 카드 */}
        <div className="relative flex flex-col justify-center gap-6 rounded-lg bg-gray-50 px-6 py-10 md:px-20">
          {/* 삼각형: 부모가 relative 여야 함 */}
          <div className={styles.shape} />

          <h1 className="text-xl text-gray-800 md:text-3xl md:leading-normal">
            <strong>Welcome to Acme.</strong> This is the example for the{' '}
            <a href="https://nextjs.org/learn" className="text-blue-600 underline">
              Next.js Learn Course
            </a>
            , brought to you by Vercel.
          </h1>

          <Link
            href="/login"
            className="inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 md:text-base"
          >
            Log in <span aria-hidden className="ml-2">→</span>
          </Link>
        </div>

        {/* 오른쪽 히어로 이미지 */}
        <div className="flex items-center justify-center md:px-28 md:py-12">
          {/* 데스크톱 */}
          <div className="relative hidden w-full min-h-[320px] md:block">
            <Image
              src="/hero-desktop.png"
              alt="Screenshots of the dashboard project"
              fill
              className="object-contain"
              priority
            />
          </div>
          {/* 모바일 */}
          <div className="relative w-full min-h-[280px] md:hidden">
            <Image
              src="/hero-mobile.png"
              alt="Screenshots of the dashboard project"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
