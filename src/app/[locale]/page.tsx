import { getProperties } from "@/lib/api";
import { getTranslations } from "next-intl/server";
import HomePageClient from "@/components/HomePageClient";

export default async function Home() {
  const properties = await getProperties();
  const t = await getTranslations("HomePage");

  return (
    <HomePageClient
      initialProperties={properties}
      title={t('title')}
      subtitle={t('subtitle')}
    />
  );
}
