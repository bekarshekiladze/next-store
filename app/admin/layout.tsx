import { ReactNode } from "react";
import { AdminSidebar } from "@/widgets/admin-sidebar";
import { Separator } from "@/shared/ui/separator";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <>
      <h2 className="pl-4 text-2xl">Dashboard</h2>
      <Separator className="mt-2" />
      <section className="gap-12 grid lg:grid-cols-12 mt-12">
        <div className="lg:col-span-2">
          <AdminSidebar />
        </div>
        <main className="lg:col-span-10">{children}</main>
      </section>
    </>
  );
}
