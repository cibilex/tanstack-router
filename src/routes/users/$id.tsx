import {
  createFileRoute,
  useLoaderData,
  useParams,
} from "@tanstack/react-router";
import UserDetail from "./-components/user-detail";

export const Route = createFileRoute("/users/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = useParams({ from: Route.to });

  const data = useLoaderData({ from: Route.to });
  return (
    <div>
      user detail page {id} {data}
      <UserDetail />
    </div>
  );
}
