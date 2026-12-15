export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-900">Chatbot Platform</h1>

        <p className="mt-4 text-slate-600">
          Next.js, TypeScript và Tailwind CSS đã sẵn sàng.
        </p>

        <button
          type="button"
          className="mt-6 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Bắt đầu
        </button>
      </div>
    </main>
  );
}
