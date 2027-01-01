"use cache";
import { getCachedLatestDevelopmentActivity } from "./components/github/getLatestDevelopmentActivity";
import HorizontalLayout from "./components/layout/HorizontalLayout";
import VerticalLayout from "./components/layout/VerticalLayout";

export default async function Home() {
  const latestDevelopment =
    (await getCachedLatestDevelopmentActivity()) ?? undefined;
  return (
    <div className="h-[100vh] sm:h-[100vh] md:h-[85vh] lg:h-[80vh] lg:flex lg:flex-row lg:justify-items-start md:m-20 rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.15)] text-silver-700 gap-3 dark:bg-black dark:opacity-75 bg-blend-overlay">
      <HorizontalLayout
        latestDevelopment={latestDevelopment}
        className={"hidden lg:flex gap-3"}
      />
      <VerticalLayout
        latestDevelopment={latestDevelopment}
        className={"lg:hidden block gap-3"}
      />
    </div>
  );
}
