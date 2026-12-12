import { HomePageView } from "@/components/home-page-view";
import { dictionaries } from "@/lib/i18n";

export default function Home() {
  return <HomePageView dictionary={dictionaries.en} locale="en" />;
}
