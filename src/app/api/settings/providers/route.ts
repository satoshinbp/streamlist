import {
  getSettings,
  saveSettings,
  type SubscribedProvider,
} from "@/data/settings.ts";

export async function GET() {
  const settings = await getSettings();

  return Response.json(settings);
}

export async function POST(request: Request) {
  try {
    const entry = (await request.json()) as SubscribedProvider;
    const settings = await getSettings();

    const exists = settings.providers.some(
      (p) => p.providerId === entry.providerId && p.region === entry.region,
    );

    if (!exists) {
      settings.providers.push(entry);
      await saveSettings(settings);
    }

    return Response.json({ success: true, providers: settings.providers });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to add provider" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { providerId, region } = (await request.json()) as Pick<
      SubscribedProvider,
      "providerId" | "region"
    >;
    const settings = await getSettings();

    settings.providers = settings.providers.filter(
      (p) => !(p.providerId === providerId && p.region === region),
    );

    await saveSettings(settings);

    return Response.json({ success: true, providers: settings.providers });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to remove provider" },
      { status: 500 },
    );
  }
}
