import RoomDetails from "@rooms/components/RoomDetails";
import { loadRoomInfo } from "@rooms/queries";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};
export default async function roomPage({ params }: Props) {
  const { id } = await params;
  const room = await loadRoomInfo(id);
  if (!room) {
    notFound();
  }
  return (
    <>
      <RoomDetails room={room} />
    </>
  );
}
