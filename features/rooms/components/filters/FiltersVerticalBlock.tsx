import FilterByEquipment from "./FilterByEquipment";
import FilterByPrice from "./FilterByPrice";
import Link from "next/link";

export default function FilterVerticalBlock() {
  return (
    <aside className="rooms-sidebar" aria-label="Room filters">
      <h2>Refine your search</h2>
      <FilterByEquipment />
      <FilterByPrice />
      <Link href="/rooms" className="rooms-reset">Reset filters</Link>
    </aside>
  );
}
