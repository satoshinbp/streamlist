import SettingsForm from "@/components/settings-form.tsx";
import { getSettings } from "@/data/settings.ts";

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-4 my-2">
      <h1 className="text-2xl font-bold">Settings</h1>
      <SettingsForm initialProviders={settings.providers} />
    </div>
  );
}
