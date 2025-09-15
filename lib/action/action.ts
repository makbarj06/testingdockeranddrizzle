"use server";

import { db } from "../db";
import { listBaju } from "../db/schema";
import { eq, like, desc } from "drizzle-orm";

// GET ALL DATA
export async function getAllBaju() {
  try {
    const semuaBaju = await db
      .select()
      .from(listBaju)
      .orderBy(desc(listBaju.id));

    return { success: true, data: semuaBaju };
  } catch (error) {
    console.error("Error getting baju:", error);
    return { success: false, error: "Gagal mengambil data baju" };
  }
}
