import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const recentReferrals = [
    { name: "John Doe", email: "john@example.com", status: "Pending" },
    { name: "Jane Smith", email: "jane@example.com", status: "Hired" },
    { name: "Michael Brown", email: "michael@example.com", status: "Rejected" },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-indigo-600">
          ReferralSys
        </div>

        {/* User Info */}
        <div className="px-6 py-4 border-b border-indigo-600">
          {user ? (
            <div className="space-y-1">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-indigo-200 truncate">{user.email}</p>
              <button
                onClick={handleLogout}
                className="mt-2 w-full bg-red-500 hover:bg-red-600 py-1 rounded text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <p className="text-sm text-indigo-200">No user loaded</p>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <div className="px-4 py-2 rounded-lg bg-indigo-600 cursor-pointer">
            Dashboard
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            My Referrals
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            Rewards
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            Profile
          </div>
        </nav>

        <div className="p-4 border-t border-indigo-600 text-sm">
          © 2026 ReferralSys
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">
            Dashboard
          </h1>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-600">{user.name}</span>
                <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                  {user.name[0]}
                </div>
              </>
            ) : (
              <span className="text-sm text-gray-500">No user loaded</span>
            )}
          </div>
        </header>

        {/* Content */}
        <section className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Referrals" value="42" />
            <StatCard title="Candidates" value="35" />
            <StatCard title="Pending Approvals" value="7" />
            <StatCard title="Rewards Earned" value="₹12,500" />
          </div>

          {/* Recent Referrals Table */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Recent Referrals
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Candidate Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentReferrals.map((referral, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-800">
                        {referral.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-800">
                        {referral.email}
                      </td>
                      <td
                        className={`px-6 py-4 whitespace-nowrap font-medium ${
                          referral.status === "Hired"
                            ? "text-green-600"
                            : referral.status === "Rejected"
                            ? "text-red-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {referral.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <p className="text-sm text-gray-500">{title}</p>
    <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
  </div>
);

export default Dashboard;
