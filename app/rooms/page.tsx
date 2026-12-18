import Rooms from "@rooms/components/Rooms";
import { SearchParams } from "@rooms/types";

type Props = {
  searchParams: Promise<SearchParams>;
};
export default function roomsPage({ searchParams }: Props) {
  return (
    <>
      <Rooms searchParams={searchParams} />
    </>
  );
}
