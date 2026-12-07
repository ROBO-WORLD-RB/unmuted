import { revalidatePath } from "next/cache";

/** Public pages read from the DB with ISR; refresh them all after any admin write. */
export function revalidatePublic() {
  revalidatePath("/", "layout");
}
