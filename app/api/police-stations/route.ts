import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim() || "";

    if (!search) {
      return NextResponse.json(
        { success: false, message: "Search value is required." },
        { status: 400 },
      );
    }

    const baseUrl = process.env.GEOLOC_API_BASE_URL;

    if (!baseUrl) {
      return NextResponse.json(
        { success: false, message: "Geoloc API URL is not configured." },
        { status: 500 },
      );
    }

    const apiUrl = new URL(
      `${baseUrl.replace(/\/$/, "")}/police-stations/search-all`,
    );

    apiUrl.searchParams.set("search", search);

    const response = await fetch(apiUrl.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: "Failed to fetch police stations." },
        { status: response.status },
      );
    }

    const result = await response.json();

    const stations = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : [];

    const data = stations.map((station: any, index: number) => ({
      id: String(station.id ?? index),
      name:
        station.name ??
        station.station_name ??
        station.police_station_name ??
        station.officename ??
        "",
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error("Police stations API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch police stations." },
      { status: 500 },
    );
  }
}
