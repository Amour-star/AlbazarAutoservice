import { NextResponse } from "next/server";
import { fetchInventoryCarById } from "../../../lib/carsServer";

export async function GET(_req, context) {
  const params = await context.params;
  const id = params?.id;
  const result = await fetchInventoryCarById(id);

  if (result.error) {
    return NextResponse.json({ error: "Kon voertuig niet laden." }, { status: 500 });
  }
  if (!result.car) {
    return NextResponse.json({ error: "Voertuig niet gevonden." }, { status: 404 });
  }
  return NextResponse.json(result.car);
}
