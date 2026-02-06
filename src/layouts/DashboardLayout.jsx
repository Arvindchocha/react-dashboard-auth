import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

/**
 * Dashboard layout with sidebar and navbar
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to display in the main area
 */
function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
