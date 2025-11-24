import SearchPlaces from "~/components/search-places";
import type { Route } from "./+types/places";
import PlaceCard from "~/components/main/place-card";
import HeaderTitle from "~/components/header-title";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nzimbo dzose" },
    { name: "description", content: "Welcome to Nzvimbo!" },
  ];
}

function Places() {
  return (
    <div className="p-8">
      <SearchPlaces />
      <HeaderTitle title="Search Results" />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <PlaceCard />
        <PlaceCard />
        <PlaceCard />
        <PlaceCard />
        <PlaceCard />
      </div>
      <HeaderTitle title="Similar Search" />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <PlaceCard />
      </div>
    </div>
  );
}

export default Places;
