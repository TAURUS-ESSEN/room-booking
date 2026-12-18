import { loadSearchedRooms } from "@rooms/queries";
import RoomsList from "./RoomsList";
import FilterVerticalBlock from "./filters/FiltersVerticalBlock";
import FiltersHorizontalBlock from "./filters/FiltersHorizontalBlock";
import searchRooms from "@rooms/service";
import { Room, SearchParams } from "@rooms/types";
import "./rooms.css";

type Props = {
  searchParams: Promise<SearchParams>;
};

export default async function Rooms({ searchParams }: Props) {
  const params = await searchParams;
  let rooms: Room[] | null = null;

  try {
    rooms = await loadSearchedRooms(params);
  } catch (error) {
    console.error("Could not load rooms", error);
  }

  const filtered = searchRooms(rooms, params);

  return (
    <main className="rooms-page">
      <header className="rooms-heading">
        <div>
          <h1>Find your meeting room</h1>
          <p>Thoughtful spaces for productive conversations.</p>
        </div>
        <p className="rooms-hours">Monday–Friday · 08:00–18:00 UTC</p>
      </header>

      <FiltersHorizontalBlock />

      <div className="rooms-content">
        <FilterVerticalBlock />
        <div className="rooms-results">
          {filtered === null ? (
            <p className="rooms-message" role="alert">Could not load rooms. Check your search and try again.</p>
          ) : (
            <RoomsList rooms={filtered} />
          )}
        </div>
      </div>

      <div className="rooms-summary">
        <span>{filtered !== null && `Showing ${filtered.length} ${filtered.length === 1 ? "room" : "rooms"}`}</span>
        <span>All times in UTC</span>
      </div>
    </main>
  );
}
