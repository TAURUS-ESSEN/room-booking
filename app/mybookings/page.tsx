import MyBookings from "@/features/bookings/components/MyBookings";
type Props = {
  searchParams: Promise<{
    bookings: "cancelled" | "active" | "past";
  }>;
};

export default function myBookingsPage({ searchParams }: Props) {
    return (
    <>
      <MyBookings searchParams={searchParams}/>
    </>
  );
}
