import {
  Link,
  linkOptions,
  Outlet,
  createRootRoute,
} from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootComponent,
});

const links = linkOptions([
  {
    to: "/",
    metadata: {
      label: "Home Page",
    },
  },
  {
    to: "/orders",
    metadata: {
      label: "Orders page",
    },
  },
  {
    to: "/orders/$id",
    params: {
      id: "1",
    },
    search: {
      page: 1,
    },
    metadata: {
      label: "Order 1",
    },
  },
]);

function Navbar() {
  return (
    <div className="flex justify-around py-2 mb-2 border-b border-gray-200 ">
      {links.map(({ metadata, ...link }) => {
        return (
          <Link
            activeOptions={{
              exact: true,
              includeSearch: false,
            }}
            activeProps={{
              className:
                "bg-indigo-50 text-indigo-700 border-indigo-500 font-bold",
            }}
            inactiveProps={{
              className: "bg-gray-50 text-gray-700 border-gray-200",
            }}
            className="p-2 border rounded-md  shadow  hover:scale-105 active:bg-indigo-300 active:scale-95  duration-300"
            key={link.to}
            {...link}
          >
            {({ isActive }) => (
              <div>
                {metadata.label} {isActive ? "active" : "inactive"}
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}

function RootComponent() {
  return (
    <>
      <Navbar />
      <div className=" container mx-auto">
        <Outlet />
      </div>
    </>
  );
}
