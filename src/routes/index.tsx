import { createFileRoute, useBlocker } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: IndexComponent,
});

export function IndexComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const { proceed, status, reset } = useBlocker({
    shouldBlockFn: ({ next }) => {
      if (next.routeId === "/users") return true;
      if (count % 10 > 5) return false;
      return true;
    },
    withResolver: true,
  });

  return (
    <div>
      <h1>Count: {count}</h1>
      {status === "blocked" && (
        <>
          <div className="flex justify-center gap-3">
            <button onClick={proceed}>Proceed</button>
            <button onClick={reset}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
}
