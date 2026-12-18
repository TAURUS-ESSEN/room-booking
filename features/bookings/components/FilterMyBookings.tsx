"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function FilterMyBookings() {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const bookings = searchParams.get("bookings");

  const myBookingsFilter = {
    Upcoming: "active",
    Past: "past",
    Cancelled: "cancelled",
  };

  return (
    <div className="flex gap-2">
      {Object.entries(myBookingsFilter).map(([key, value]) => {
        return (
          <Link
            key={value}
            href={`${pathName}?bookings=${value}`}
            className={`${bookings === value ? "border-b-2  border-gray-500" : ""}`}
          >
            {key}
          </Link>
        );
      })}
    </div>
  );
}
