import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import Providers from "@/components/Providers";
import Sidebar from "@/components/Sidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <Providers>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="main-content flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8">
          <div className="page-enter">{children}</div>
        </main>
      </div>
    </Providers>
  );
}
