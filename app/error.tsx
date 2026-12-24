"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="p-12">
      <p role="alert">No pudimos cargar la agenda.</p>
      <button className="underline" onClick={reset}>
        Reintentar
      </button>
    </main>
  );
}
