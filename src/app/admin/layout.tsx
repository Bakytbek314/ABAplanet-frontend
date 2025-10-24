import AdminSidebar from "@widgets/adminPageWidgets/adminSidebar/ui/sidebar";
import 'primereact/resources/themes/lara-light-green/theme.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <main >
            <AdminSidebar />
            <section className="admin_layout">
                {children}
            </section>
        </main>
    );
}
