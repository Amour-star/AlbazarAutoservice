import { NextResponse } from "next/server";
import { fetchInventoryCars } from "../../lib/carsServer";

export async function GET() {
  const result = await fetchInventoryCars();
  if (result.error) {
    return NextResponse.json(
      { cars: [], configured: result.configured, error: true },
      { status: 500 }
    );
  }
  return NextResponse.json(result.cars);
}
