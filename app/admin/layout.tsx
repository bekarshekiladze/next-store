import { ReactNode } from "react";
import { AdminSidebar } from "@/widgets/admin-sidebar";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <>
      <AdminSidebar />
      <main>{children}</main>
    </>
  );
}
