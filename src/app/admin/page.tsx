import type { Metadata } from "next";
import React from "react";
import { AdminPortalClient } from "./admin-client";

export const metadata: Metadata = {
  title: "Portal Administrator",
  description: "Panel pengelolaan konten website resmi Pemerintah Desa Sanding Kecamatan Petir.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
