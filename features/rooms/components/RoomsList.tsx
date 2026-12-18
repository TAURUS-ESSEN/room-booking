import { ROOMS_EQUIPMENT } from "@rooms/constants";
import type { Room, Equipment } from "@rooms/types";
import { ArrowUpRight, Building2, Users, Monitor, Video, Presentation, Projector } from "lucide-react";
import SortBy from "./filters/SortBy";
import Link from "next/link";
import Image from "next/image";

const equipmentIcons = {
  display: Monitor,
  video_conferencing: Video,
  whiteboard: Presentation,
  projector: Projector,
};

type Props = {
  rooms: Room[];
};

export default function RoomsList({ rooms }: Props) {
  return (
    <section>
      <div className="rooms-results-heading">
        <h2>
          {rooms.length} {rooms.length === 1 ? "room" : "rooms"} to explore
        </h2>
        <SortBy />
      </div>

      {rooms.length === 0 && (
        <p className="rooms-message">No rooms match your search. Try a different time or adjust your filters.</p>
      )}

      <div className="rooms-grid">
        {rooms.map((room) => (
          <article key={room.id} className="rooms-card">
            {/* Replace this placeholder with the room photo later. */}
            <div className="rooms-image-placeholder" aria-hidden="true">
              {room.images[0] && <Image src={room.images[0]} alt="Conference room" width={800} height={600} />}
              {!room.images[0] && (
                <>
                  <Building2 size={42} strokeWidth={1} />
                  <span>Room photo</span>
                </>
              )}
            </div>
            <div className="rooms-card-body">
              <div className="rooms-card-heading">
                <h3>{room.name}</h3>
                <span>
                  <Users size={17} aria-hidden="true" /> Up to {room.capacity} people
                </span>
              </div>
              <ul className="rooms-equipment">
                {room.equipment.map((equipment) => {
                  const key = equipment as Equipment;
                  const Icon = equipmentIcons[key] ?? Monitor;
                  return (
                    <li key={equipment}>
                      <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                      {ROOMS_EQUIPMENT[key] ?? equipment}
                    </li>
                  );
                })}
              </ul>
              <div className="rooms-card-footer">
                <span>
                  <strong>€{(room.hourlyRateCents / 100).toFixed(2)}</strong> / hour
                </span>
                <Link href={`/rooms/${room.id}`}>
                  View room <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
