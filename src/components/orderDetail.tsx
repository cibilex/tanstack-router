import { useParams } from "@tanstack/react-router";

function OrderDetail() {
  const params = useParams({ from: "/orders/$id" });
  console.log(params, "params");

  return <div>{params.id}</div>;
}

export default OrderDetail;
