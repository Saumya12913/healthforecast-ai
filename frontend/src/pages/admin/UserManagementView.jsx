import React, { useState, useEffect } from 'react';
import { Users, Plus, Shield, Check, X, Trash2, Edit } from 'lucide-react';
import { systemAPI } from '../../services/api';

export const UserManagementView = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'DOCTOR',
    department: 'Internal Medicine',
  });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await systemAPI.getUsers();
      setUsers(res.data?.data || res.data || []);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await systemAPI.createUser(form);
      setShowModal(false);
      setForm({ name: '', email: '', password: '', role: 'DOCTOR', department: 'Internal Medicine' });
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create user');
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      await systemAPI.updateUser(user._id || user.id, { isActive: !user.isActive });
      loadUsers();
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">User Management & Role-Based Access Control</h1>
          <p className="text-xs text-slate-400 mt-1">
            Enforce least-privilege clinical security across DOCTOR, HOSPITAL_ADMIN, RESEARCHER, and SYSTEM_ADMIN roles.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold text-xs shadow-lg shadow-teal-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Practitioner
        </button>
      </div>

      <div className="bg-navy-900/40 rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-slate-400 bg-white/5">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {users.map((u) => (
                <tr key={u._id || u.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-white">{u.name}</div>
                    <div className="text-[11px] text-slate-400">{u.email}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold font-mono ${
                      u.role === 'DOCTOR' ? 'bg-teal-500/10 text-teal-300' :
                      u.role === 'HOSPITAL_ADMIN' ? 'bg-blue-500/10 text-blue-300' :
                      u.role === 'RESEARCHER' ? 'bg-amber-500/10 text-amber-300' :
                      'bg-purple-500/10 text-purple-300'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{u.department}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold ${
                      u.isActive !== false ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${u.isActive !== false ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                      {u.isActive !== false ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleToggleStatus(u)}
                      className="px-2.5 py-1 rounded-lg bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 border border-white/10 text-[11px] transition-all"
                    >
                      {u.isActive !== false ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm">
          <div className="bg-navy-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-base font-bold text-white mb-4">Add System User & Assign Role</h2>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-navy-800 text-white rounded-xl px-3 py-2 text-xs border border-white/10 focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-navy-800 text-white rounded-xl px-3 py-2 text-xs border border-white/10 focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Temporary Password</label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-navy-800 text-white rounded-xl px-3 py-2 text-xs border border-white/10 focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Assigned Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-navy-800 text-white rounded-xl px-3 py-2 text-xs border border-white/10 focus:outline-none focus:border-teal-500"
                >
                  <option value="DOCTOR">Doctor</option>
                  <option value="HOSPITAL_ADMIN">Hospital Administrator</option>
                  <option value="RESEARCHER">Healthcare Researcher</option>
                  <option value="SYSTEM_ADMIN">System Administrator</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Department</label>
                <input
                  type="text"
                  required
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full bg-navy-800 text-white rounded-xl px-3 py-2 text-xs border border-white/10 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-navy-800 text-slate-300 text-xs hover:bg-navy-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-500 text-navy-950 font-semibold text-xs hover:bg-teal-400"
                >
                  Create Practitioner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default UserManagementView;
