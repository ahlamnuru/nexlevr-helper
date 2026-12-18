import Helper from "./helper";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-5 py-14">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Nexlevr internship helper<span className="text-red-600">.</span>
      </h1>
      <p className="mb-8 mt-3 text-neutral-400">
        Ask a question about the internship. I only answer from the FAQ.
      </p>
      <Helper />
    </main>
  );
}
