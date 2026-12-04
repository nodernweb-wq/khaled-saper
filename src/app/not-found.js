import Link from "next/link";

export const metadata = { title: "الصفحة غير موجودة", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="text-7xl font-extrabold text-orange">404</p>
        <h1 className="mt-2 text-2xl font-extrabold text-navy">الصفحة دي مش موجودة</h1>
        <Link href="/" className="btn mt-6 bg-orange px-8 text-white shadow-btn">الرئيسية</Link>
      </div>
    </main>
  );
}
