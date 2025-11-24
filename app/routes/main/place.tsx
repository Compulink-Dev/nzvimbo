import type { Route } from "./+types/place";

//Fetch External Api's Client Loading
// export async function clientLoader({ params }: Route.LoaderArgs) {
//   const placeId = params.placeId;
//   const res = await fetch(
//     `https://jsonplaceholder.typicode.com/posts/${placeId}`
//   );
//   const data = await res.json();
//   return data;
// }

//If u have a load from server and db connection
export async function loader({ params }: Route.LoaderArgs) {
  const placeId = params.placeId;
  return { placeId };
}

//Mutataing Data, Server actions handles GET,POST,PUT,DELETE and data revalidates after action completes
export async function action() {}

export async function clientAction() {}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nzimbo imwe" },
    { name: "description", content: "Welcome to Nzvimbo!" },
  ];
}

function Place({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <div className="">Place id: {loaderData.placeId}</div>
    </div>
  );
}

export default Place;
