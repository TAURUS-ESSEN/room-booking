"use client";
import { SORT_BY_DICTIONARY } from "@rooms/constants";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function SortBy() {
  const pathName = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const sortBy = searchParams.get("sortBy") ?? "";

  const sortByValue = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("sortBy", e.currentTarget.value);

    router.replace(`${pathName}?${params.toString()}`);
  };

  return (
    <div className="rooms-sort">
      <label htmlFor="rooms-sort-by">Sort by</label>
      <select id="rooms-sort-by" name="sortBy" onChange={sortByValue} value={sortBy}>
        <option value="">
          Recommended
        </option>
        {Object.entries(SORT_BY_DICTIONARY).map(([key, value]) => {
          return (
            <option key={key} value={key}>
              {value}
            </option>
          );
        })}
      </select>
    </div>
  );
}
