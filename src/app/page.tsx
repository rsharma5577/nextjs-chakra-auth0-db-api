import WelcomeScreen from "@/components/WelcomeScreen";
import { Suspense } from "react";
import Loader from "@/components/Loader";

export default function RootPage() {
  return (
    <Suspense fallback={<Loader />}>
      <WelcomeScreen />
    </Suspense>
  );
}
