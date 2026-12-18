"use client";
import { ROOMS_EQUIPMENT } from "@rooms/constants";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function FilterByEquipment() {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const selected = searchParams.getAll("eqpmnt");

  const handleFilters = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value, checked } = e.currentTarget;
    const params = new URLSearchParams(searchParams.toString());
    if (checked) {
      params.append(name, value);
    } else {
      params.delete(name, value);
    }
    const query = params.toString();
    router.replace(`${pathName}${query ? `?${query}` : ""}`);
  };

  return (
      <section className="rooms-equipment-filter">
        <div>
          <h2 >Equipment</h2>
          <div className="rooms-checkboxes">
            {Object.entries(ROOMS_EQUIPMENT).map(([key, value]) => {
              return (
                <label key={key} >
                  <input
                    type="checkbox"
                    value={key}
                    name="eqpmnt"
                    checked={selected.includes(key)}
                    onChange={handleFilters}
                  />
                  <span>{value}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>
  );
}
