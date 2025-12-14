import { getRouteApi } from "@tanstack/react-router";

const Route = getRouteApi("/users/$id");
function UserDetail() {
  const params = Route.useParams();
  return <div>UserDetail {params.id}</div>;
}

export default UserDetail;
