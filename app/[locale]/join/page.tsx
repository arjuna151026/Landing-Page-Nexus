import { getDictionary } from "@/lib/dictionary";
import JoinClient from "@/components/join-client";

export default async function JoinPage({
    params,
}: {
    params: { locale: string };
}) {
    const dict = await getDictionary(params.locale);

    return <JoinClient dict={dict} locale={params.locale} />;
}