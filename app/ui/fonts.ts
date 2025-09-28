// app/ui/fonts.ts
import { Inter, Lusitana } from 'next/font/google';  // ← 둘 다 import!

export const inter = Inter({ subsets: ['latin'] });

export const lusitana = Lusitana({
  weight: ['400', '700'],   // 문자열 배열
  subsets: ['latin'],
});
