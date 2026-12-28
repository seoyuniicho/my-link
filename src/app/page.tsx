export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 text-center dark:bg-zinc-950">
      <section className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-zinc-200/80 bg-white px-8 py-12 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 text-2xl font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
        >
          조
        </div>
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            조서윤
          </h1>
          <p className="break-keep text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다.
          </p>
        </div>
      </section>
    </main>
  );
}
