import LogStream from "./components/LogStream/LogStream";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900 px-4 py-8">
      <main className="w-full max-w-5xl">
        <LogStream />
      </main>
    </div>
  );
}
