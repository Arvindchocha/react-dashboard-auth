import { useAuth } from "../hooks/useAuth";

function Navbar() {
      const {logout , user}= useAuth();
    
  return ( 
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <div className="flex items-center gap-3">

      <button onClick={logout} className="ml-4 text-red-500 hover:text-red-700 border border-red-500 hover:border-red-700 px-3 py-1 rounded cursor-pointer">
        Logout
      </button>

      <p className="text-sm text-gray-600 border-l pl-4">
  Welcome, <span className="font-semibold">{user?.name}</span>
</p>
      </div>
    </div>
  );
}

export default Navbar;
