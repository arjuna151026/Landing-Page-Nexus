import { getDictionary } from "@/lib/dictionary";
import HomeClient from "@/components/home-client";

export default async function Home({
  params,
}: {
  params: { locale: string };
}) {
  const dict = await getDictionary(params.locale);

  return <HomeClient dict={dict} locale={params.locale} />;
}
