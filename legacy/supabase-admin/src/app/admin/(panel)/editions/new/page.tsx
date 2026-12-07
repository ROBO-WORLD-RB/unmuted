import PageHeader from "@/components/admin/PageHeader";
import { cardCls } from "@/components/admin/ui";
import { adminDb } from "@/lib/admin/db";
import EditionForm from "../EditionForm";
import { saveEdition } from "../actions";

export const metadata = { title: "New edition" };

export default async function NewEdition() {
  await adminDb();
  return (
    <>
      <PageHeader title="New edition" />
      <div className={cardCls}><EditionForm action={saveEdition.bind(null, null)} /></div>
    </>
  );
}
