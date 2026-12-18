export function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-[1200px] flex-col justify-center px-5 md:px-10">
      <p className="font-mono text-sm text-[#a0a7b4]">redesign-2026 · phase 0</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance md:text-6xl">
        Lucas Casarim, Software Engineer
      </h1>
      <p className="mt-6 max-w-xl text-[#c9ced6]">
        The new site is being built. Until it ships, the CV is the fastest way to reach me.
      </p>
      <a
        className="mt-8 w-fit rounded-lg bg-[#ff9f45] px-5 py-3 font-medium text-[#1a0f05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9f45]"
        href={`${import.meta.env.BASE_URL}cv/Lucas_Casarim_CV_EN.pdf`}
      >
        Download CV
      </a>
    </main>
  );
}
