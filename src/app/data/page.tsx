"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function DataPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleClick = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/letterboxd/export", { method: "POST" });
      const data = await res.json();

      if (data.status === "ok") {
        setMessage(`Exported to: ${data.filePath}`);
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage("❌ Failed to export");
    } finally {
      setLoading(false);
    }
  };

  return <Button onClick={handleClick}>Export Letterboxd Data</Button>;
}
