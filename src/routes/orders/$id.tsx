import { createFileRoute } from "@tanstack/react-router";
import z from "zod";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { useState } from "react";

const productSearchSchema = z.object({
  page: fallback(z.number(), 2),
  limit: fallback(z.number(), 10).default(10),
});

export const Route = createFileRoute("/orders/$id")({
  component: RouteComponent,
  validateSearch: zodValidator(productSearchSchema),
});

function RouteComponent() {
  const { page, limit } = Route.useSearch();
  const [value, setValue] = useState({
    page,
    limit,
  });
  const navigate = Route.useNavigate();

  const handleClick = () => {
    navigate({
      from: Route.to,
      search: { page: value.page, limit: value.limit },
    });
  };
  return (
    <>
      <input
        type="number"
        value={value.page}
        onChange={(e) => setValue({ ...value, page: Number(e.target.value) })}
      />
      <button onClick={handleClick}>Submit</button>
    </>
  );
}
