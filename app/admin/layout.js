import NavBarAdmin from "../_components/AdminSidebar/NavBarAdmin";
import SidebarAdmin from "../_components/AdminSidebar/SidebarAdmin";

export const metadata = {
  title: "Admin",
  description: "Welcome to the HireMind Ai Official Admin panel.",
};

export default function AdminLayout({ children }) {
  return (
    <div className="flex">
      <aside className="fixed w-auto flex h-screen bg-[#111827] border-r border-gray-700">
        <SidebarAdmin />
      </aside>
      <main className="ml-47 flex-1 bg-linear-to-br from-[#0f172a] to-[#1e293b] min-h-screen">
        <nav>
          <NavBarAdmin />
        </nav>
        {children}
      </main>
    </div>
  );
}

//from-[#0c2d1b] via-[#093120] to-[#074021]

//hover=> #1f2937
//bg=> #0f172a
//sidebar=> #111827
//card=> #1e293b
//text=> #fff
//sec Text=> #94a3b8
//Accent color=> #3b82f6
