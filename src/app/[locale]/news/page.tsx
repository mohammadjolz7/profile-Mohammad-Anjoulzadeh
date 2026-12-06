import { redirect } from "next/navigation";

export default function NewsPage({
  params,
}: {
  params: { locale: string };
}) {
  redirect(`/${params.locale}/blog`);
}