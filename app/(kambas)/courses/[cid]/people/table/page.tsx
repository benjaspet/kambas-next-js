import { redirect } from "next/navigation";

export default async function PeopleTablePage({
  params,
}: {
  params: Promise<{ cid: string }>;
}) {
  const { cid } = await params;
  redirect(`/courses/${cid}/people`);
}
