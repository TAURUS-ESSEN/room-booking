"use client";
import { CalendarDays, Clock3, Hourglass, Users, ArrowUpRight } from "lucide-react";
import { START_TIME } from "@rooms/constants";
import type { SearchQuery } from "@rooms/types";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { ReactNode } from "react";
import { useForm } from "react-hook-form";

export default function FiltersHorizontalBlock() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SearchQuery>({
    mode: "onTouched",
    values: {
      date: searchParams.get("date") ?? "",
      starts_at: searchParams.get("starts_at") ?? "",
      duration: searchParams.get("duration") ?? "1",
      capacity: searchParams.get("capacity") ?? "",
    },
  });

  const onSubmit = (data: SearchQuery) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(data).forEach(([key, value]) => {
      if (value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    const query = params.toString();
    router.push(query ? `${pathName}?${query}` : pathName);
  };

  const renderErrors = (name: keyof SearchQuery): ReactNode | null => {
    const error = errors[name];
    if (error) return <div className="error">{error.message}</div>;
    return null;
  };
  const today = new Date().toISOString().split("T")[0];
  return (
    <section className="rooms-search">
      <form onSubmit={handleSubmit(onSubmit)} className="rooms-search-form">
        <div className="rooms-search-field">
          <CalendarDays size={24} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="rooms-date">Date</label>
          <input id="rooms-date" min={today} type="date" {...register("date", { required: "Date is required" })} />
          {renderErrors("date")}
        </div>

        <div className="rooms-search-field">
          <Clock3 size={24} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="rooms-starts_at">Start time</label>
          <select id="rooms-starts_at" {...register("starts_at", { required: "Starttime is required" })}>
            <option value={""}>Select time</option>
            {START_TIME.map((time) => (
              <option value={time} key={time}>
                {time}
              </option>
            ))}
          </select>
          {renderErrors("starts_at")}
        </div>

        <div className="rooms-search-field">
          <Hourglass size={24} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="rooms-duration">Duration</label>
          <select id="rooms-duration" {...register("duration")}>
            {Array.from({ length: 6 }).map((_, index) => (
              <option value={index + 1} key={index}>
                {index + 1} {index === 0 ? "hour" : "hours"}
              </option>
            ))}
          </select>
        </div>

        <div className="rooms-search-field">
          <Users size={24} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="rooms-capacity">Guests</label>
          <select id="rooms-capacity" {...register("capacity")}>
            <option value={""}>Any size</option>
            {Array.from({ length: 10 }).map((_, index) => (
              <option value={index + 1} key={index}>
                {index + 1}
              </option>
            ))}
          </select>
        </div>

        <div>
          <button type="submit" className="rooms-search-button">
            {isSubmitting ? "Searching..." : "Search rooms"} <ArrowUpRight size={20} aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}
