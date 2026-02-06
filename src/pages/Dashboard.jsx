import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import { getUsers } from "../services/api";

function Dashboard() {
  const [users, setUsers] = useState([]);


  useEffect(() => {
    getUsers().then((data) => setUsers(data));
  }, []);

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Total Users" value={users.length} />
        <StatCard title="Active Users" value="8" />
        <StatCard title="Revenue" value="$1200" />
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Users</h2>
        <ul>
          {users.map((user) => (
            <li key={user.id} className="border-b py-2">
              {user.name} – {user.email}
            </li>
          ))}
        </ul>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
