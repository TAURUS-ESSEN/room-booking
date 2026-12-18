import { createClient } from "@supabase/server";
import { showNumberMyActiveBookings } from "@/features/bookings/actions";
import MainNavigation from "@/components/MainNavigation";

export default async function MainNavigationServer() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = !error ? data?.claims : null;

  let activeBookings: number | null = null;
  if (claims?.sub) {
    try {
      activeBookings = await showNumberMyActiveBookings();
    } catch (error) {
      console.error("Could not load active bookings count", error);
    }
  }

  return <MainNavigation claims={claims} activeBookings={activeBookings} />;
}
