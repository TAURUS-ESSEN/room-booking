import { Room, Equipment } from "@rooms/types";
import { ROOMS_EQUIPMENT } from "@rooms/constants";
import RoomBookingForm from "./RoomBookingForm";
import ShowCurrentRoomBooking from "@/features/bookings/components/ShowCurrentRoomBookings";
import { createClient } from "@/lib/supabase/server";
import LoginLink from "@/features/auth/components/LoginLink";
import { ArrowLeft, Building2, Users, Monitor, Video, Presentation, Projector } from "lucide-react";
import Link from "next/link";
import "./room-details.css";
import Image from "next/image";

const equipmentIcons = {
  display: Monitor,
  video_conferencing: Video,
  whiteboard: Presentation,
  projector: Projector,
};

type Props = {
  room: Room;
};

export default async function RoomDetails({ room }: Props) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = !error ? data?.claims : null;
  const price = room.hourlyRateCents / 100;

  return (
    <main className="room-details">
      <Link href="/rooms" className="room-back-link">
        <ArrowLeft size={19} aria-hidden="true" /> Back to rooms
      </Link>

      <header className="room-details-heading">
        <h1>{room.name}</h1>
        <div className="room-details-subtitle">
          <p>{room.description}</p>
          <span>
            <Users size={24} strokeWidth={1.5} aria-hidden="true" /> Up to {room.capacity} people
          </span>
        </div>
      </header>


      <div className="room-gallery" role="img" aria-label={`Photo placeholders for ${room.name}`}>
        <div className="room-photo-placeholder room-photo-main" aria-hidden="true">
          {room.images[0] && <Image src={room.images[0]} alt="Conference room" fill sizes="(max-width: 760px) 92vw, 64vw" className="room-gallery-image" />}
          {!room.images[0] && (
            <>
              <Building2 size={62} strokeWidth={1} />
              <span>Room photo</span>
            </>
          )}
        </div>
        <div className="room-photo-placeholder" aria-hidden="true">
          {room.images[1] && <Image src={room.images[1]} alt="Conference room" fill sizes="(max-width: 760px) 46vw, 28vw" className="room-gallery-image" />}
          {!room.images[1] && (
            <>
              <Building2 size={36} strokeWidth={1} />
              <span>Room photo</span>
            </>
          )}
        </div>
        <div className="room-photo-placeholder" aria-hidden="true">
          {room.images[2] && <Image src={room.images[2]} alt="Conference room" fill sizes="(max-width: 760px) 46vw, 28vw" className="room-gallery-image" />}
          {!room.images[2] && (
            <>
              <Building2 size={62} strokeWidth={1} />
              <span>Room photo</span>
            </>
          )}
        </div>
      </div>

      <div className="room-details-content">
        <div className="room-information">
          <section className="room-about">
            <h2>About this room</h2>
            <p>{room.description}</p>
          </section>

          <section className="room-equipment-section">
            <h2>Equipment</h2>
            <ul className="room-equipment-list">
              {room.equipment.map((equipment) => {
                const key = equipment as Equipment;
                const Icon = equipmentIcons[key] ?? Monitor;
                return (
                  <li key={equipment}>
                    <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                    {ROOMS_EQUIPMENT[key] ?? equipment}
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="room-opening-hours">
            <strong>Opening hours</strong>
            <span>Monday–Friday · 08:00–18:00 UTC</span>
          </div>

          {claims && (
            <div className="room-own-bookings">
              <ShowCurrentRoomBooking id={room.id} />
            </div>
          )}
        </div>

        <section className="room-booking-panel" aria-labelledby="room-booking-title">
          <div className="room-booking-heading">
            <h2 id="room-booking-title">Book {room.name}</h2>
            <p>
              <strong>€{price.toFixed(2)}</strong>
              <span>/ hour</span>
            </p>
          </div>
          {claims ? (
            <RoomBookingForm price={price} />
          ) : (
            <div className="room-booking-sign-in">
              <p>Sign in to choose your time and book this room.</p>
              <LoginLink />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
