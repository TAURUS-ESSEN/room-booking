"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function FilterByPrice() {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const minPrice = Number(searchParams.get("minprice") ?? 0);
  const maxPrice = Number(searchParams.get("maxprice") ?? 50);

  const [maxPriceState, setMaxPriceState] = useState(maxPrice ?? 50);
  const [minPriceState, setMinPriceState] = useState(minPrice ?? 5);

  const handleChanges = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("maxprice", maxPriceState.toString());
    params.set("minprice", minPriceState.toString());
    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  };

  return (
    <fieldset className="rooms-price-filter">
      <legend>Hourly price</legend>
      <p>
        €{minPriceState} – €{maxPriceState} / hour
      </p>
      <div className="relative h-6">
        <div aria-hidden="true" className="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded bg-gray-200" />

        <input
          type="range"
          className="price-range-input"
          name="minprice"
          aria-label="Minimum hourly price"
          min={0}
          max={50}
          step={5}
          value={minPriceState}
          onChange={(e) => setMinPriceState(Math.min(e.currentTarget.valueAsNumber, maxPriceState - 5))}
        />
        <input
          type="range"
          className="price-range-input"
          name="maxprice"
          aria-label="Maximum hourly price"
          min={0}
          max={50}
          step={5}
          value={maxPriceState}
          onChange={(e) => setMaxPriceState(Math.max(e.currentTarget.valueAsNumber, minPriceState + 5))}
        />
      </div>
      <div className="rooms-price-limits"><span>0</span><span>50</span></div>
      <div>
        <button type="button" onClick={handleChanges} className="rooms-apply">
          Apply
        </button>
      </div>
    </fieldset>
  );
}
