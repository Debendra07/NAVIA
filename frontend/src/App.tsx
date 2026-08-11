import { useQuery } from "@tanstack/react-query";

import { getHealth } from "./services/health";

function App() {
  const healthQuery = useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen items-center justify-center px-6">
        <section className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-2xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              NAVIA
            </p>

            <h1 className="text-4xl font-bold tracking-tight">
              NAVIA Foundation
            </h1>

            <p className="mt-4 text-slate-400">
              Your NAVIA workspace foundation is running.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">
                Backend status
              </span>

              <span
                className={
                  healthQuery.isSuccess
                    ? "rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400"
                    : "rounded-full bg-red-500/10 px-3 py-1 text-sm text-red-400"
                }
              >
                {healthQuery.isSuccess
                  ? "Connected"
                  : healthQuery.isLoading
                    ? "Connecting..."
                    : "Offline"}
              </span>
            </div>

            {healthQuery.data && (
              <div className="mt-4 space-y-1 text-sm text-slate-400">
                <p>
                  Application:{" "}
                  <span className="text-slate-200">
                    {healthQuery.data.app}
                  </span>
                </p>

                <p>
                  Version:{" "}
                  <span className="text-slate-200">
                    {healthQuery.data.version}
                  </span>
                </p>
              </div>
            )}

            {healthQuery.error && (
              <p className="mt-4 text-sm text-red-400">
                Unable to connect to the FastAPI backend.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;