import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/users/user-{$id}")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  return (
    <div>
      xxx Hello "/users/user-{params.id}"! {params.id}
    </div>
  );
}
