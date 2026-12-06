import React, { useEffect, useState } from "react";
import { userService } from "../adminServices/adminServices";
import { toast } from "react-toastify";
import { FiUsers, FiMail, FiShield } from "react-icons/fi";

function AdminUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // GET ALL USERS
  const getUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getUser();
      console.log(response);
      setUsers(response.users || response.data || response);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Manage{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Users
            </span>
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Directory of all registered accounts and platform roles.
          </p>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-indigo-400/25 bg-indigo-500/10 px-5 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white">
            <FiUsers className="text-lg" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Total Users
            </p>
            <h2 className="text-2xl font-extrabold text-white leading-none mt-0.5">
              {users.length}
            </h2>
          </div>
        </div>
      </div>

      {/* USER TABLE */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d1326]/90 backdrop-blur-xl shadow-2xl shadow-black/40">
        {loading ? (
          <div className="p-16 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mb-3" />
            <p className="text-sm text-slate-400">Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="p-16 text-center">
            <FiUsers className="mx-auto mb-3 text-4xl text-slate-500" />
            <p className="text-lg font-semibold text-white">No users found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10 text-sm">
                {users.map((user, index) => {
                  const displayName = user.name || user.username || "N/A";
                  return (
                    <tr
                      key={user._id || user.id || index}
                      className="transition hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-4 font-medium text-slate-500">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-xs font-bold uppercase text-white">
                            {displayName.charAt(0)}
                          </div>
                          <span className="font-semibold text-white">
                            {displayName}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-slate-300">
                        <span className="inline-flex items-center gap-2">
                          <FiMail className="text-indigo-400" />
                          {user.email || "N/A"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold border ${
                            user.role === "admin"
                              ? "bg-purple-500/15 text-purple-300 border-purple-500/30"
                              : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                          }`}
                        >
                          <FiShield className="text-xs" />
                          {user.role || "User"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminUser;