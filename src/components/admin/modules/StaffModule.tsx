'use client';

import React, { useState } from 'react';
import {
  Loader2,
  Plus,
  Shield,
  ShieldAlert,
  Trash2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { formatAdminDate } from '@/components/admin/admin-types';
import {
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
  type BadgeTone,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { AdminRole, AdminStaffMember } from '@/types';

const ROLE_TONES: Record<AdminRole, BadgeTone> = {
  admin: 'navy',
  editor: 'gold',
  hr_reviewer: 'green',
  disabled: 'red',
};

const ROLE_LABELS: Record<AdminRole, string> = {
  admin: 'Full Admin',
  editor: 'CMS Editor',
  hr_reviewer: 'HR Reviewer',
  disabled: 'Disabled',
};

export function StaffModule() {
  const { adminUser, staff, addOrUpdateStaff, removeStaff } = useDemoStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Exclude<AdminRole, 'disabled'>>('editor');
  const [isSaving, setIsSaving] = useState(false);
  const [busyEmail, setBusyEmail] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const isSuperAdmin = adminUser?.role === 'admin';

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4500);
  };

  const handleAddStaff = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isSuperAdmin) return;
    setIsSaving(true);
    try {
      const saved = await addOrUpdateStaff(email.trim().toLowerCase(), role, name.trim() || undefined);
      setEmail('');
      setName('');
      setRole('editor');
      showToast(`Authorized ${saved.email} with role "${ROLE_LABELS[saved.role]}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save staff member.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRoleChange = async (member: AdminStaffMember, nextRole: AdminRole) => {
    if (!isSuperAdmin) return;
    setBusyEmail(member.email);
    try {
      await addOrUpdateStaff(member.email, nextRole, member.name);
      showToast(`Updated ${member.email} to "${ROLE_LABELS[nextRole]}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update staff role.', 'error');
    } finally {
      setBusyEmail(null);
    }
  };

  const handleRemove = async (member: AdminStaffMember) => {
    if (!isSuperAdmin) return;
    setBusyEmail(member.email);
    try {
      await removeStaff(member.email);
      showToast(`Removed ${member.email} from authorized staff.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to remove staff member.', 'error');
    } finally {
      setBusyEmail(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Staff & Access Control"
        description="Manage authorized Google Workspace accounts and administrative roles stored in PostgreSQL (admin_staff)."
        badge={<StatusBadge label={`${staff.length} Staff Accounts`} tone="navy" />}
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      {!isSuperAdmin ? (
        <div className="mb-6 flex items-start gap-3 rounded-sm border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <p className="font-bold">Read-Only Access</p>
            <p className="mt-0.5 leading-relaxed">
              Your current role is <strong>{adminUser?.role ?? 'unknown'}</strong>. Only accounts
              with the <strong>admin</strong> role can add, modify, disable, or remove staff access.
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleAddStaff}
          className="mb-6 rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center gap-2 border-b border-[#F4F5F6] pb-3">
            <Shield className="h-4 w-4 text-[#C49A35]" />
            <h2 className="text-base font-bold text-[#082840]">
              Authorize New Google Account or Update Role
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label
                htmlFor="staff-email"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
              >
                Google Email Address *
              </label>
              <input
                id="staff-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@gmail.com"
                className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840] focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
              />
            </div>

            <div>
              <label
                htmlFor="staff-name"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
              >
                Display Name (Optional)
              </label>
              <input
                id="staff-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840] focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
              />
            </div>

            <div>
              <label
                htmlFor="staff-role"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
              >
                Access Role *
              </label>
              <select
                id="staff-role"
                value={role}
                onChange={(e) => setRole(e.target.value as Exclude<AdminRole, 'disabled'>)}
                className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
              >
                <option value="admin">admin — Full Access</option>
                <option value="editor">editor — Content &amp; Catalog</option>
                <option value="hr_reviewer">hr_reviewer — Careers &amp; Inbox</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#061B2C] disabled:opacity-60"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#C49A35]" />
              ) : (
                <Plus className="h-4 w-4 text-[#C49A35]" />
              )}
              <span>{isSaving ? 'Saving...' : 'Authorize Staff Member'}</span>
            </button>
          </div>
        </form>
      )}

      {staff.length === 0 ? (
        <EmptyModuleState
          icon={<UserCheck className="h-6 w-6" />}
          title="No Staff Accounts Found"
          description="Authorized Google accounts added here or via ADMIN_GOOGLE_EMAILS will appear in this roster."
        />
      ) : (
        <div className="overflow-hidden rounded-sm border border-[#DCE2E8] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE2E8] bg-[#F4F5F6] text-[11px] font-bold uppercase tracking-wider text-[#082840]">
                  <th className="px-4 py-3">Staff Member</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Last Sign-In</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE2E8]">
                {staff.map((member) => {
                  const isSelf =
                    adminUser?.email.toLowerCase() === member.email.toLowerCase();
                  const isBusy = busyEmail === member.email;
                  return (
                    <tr key={member.email} className="hover:bg-[#F4F5F6]/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {member.avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={member.avatarUrl}
                              alt={member.name || member.email}
                              referrerPolicy="no-referrer"
                              className="h-8 w-8 rounded-full border border-[#DCE2E8] object-cover"
                            />
                          ) : (
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#082840] text-xs font-bold text-[#C49A35]">
                              {(member.name || member.email).slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-[#082840]">
                                {member.name || member.email}
                              </p>
                              {isSelf ? (
                                <StatusBadge label="Current Session" tone="gold" />
                              ) : null}
                            </div>
                            <p className="font-mono text-xs text-[#485563]">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {isSuperAdmin && !isSelf ? (
                          <select
                            aria-label={`Role for ${member.email}`}
                            disabled={isBusy}
                            value={member.role}
                            onChange={(e) =>
                              void handleRoleChange(member, e.target.value as AdminRole)
                            }
                            className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 text-xs font-semibold text-[#082840] disabled:opacity-60"
                          >
                            <option value="admin">admin</option>
                            <option value="editor">editor</option>
                            <option value="hr_reviewer">hr_reviewer</option>
                            <option value="disabled">disabled</option>
                          </select>
                        ) : (
                          <StatusBadge
                            label={ROLE_LABELS[member.role] ?? member.role}
                            tone={ROLE_TONES[member.role] ?? 'slate'}
                          />
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#485563]">
                        {member.lastLoginAt
                          ? formatAdminDate(member.lastLoginAt)
                          : 'Never signed in'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {isSuperAdmin && !isSelf ? (
                          <div className="inline-flex items-center gap-1.5">
                            {member.role !== 'disabled' ? (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRoleChange(member, 'disabled')}
                                title="Disable access"
                                className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 hover:border-amber-300 hover:bg-amber-50 disabled:opacity-60"
                              >
                                <UserX className="h-3.5 w-3.5" />
                                <span>Disable</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRoleChange(member, 'editor')}
                                title="Re-enable access as editor"
                                className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-60"
                              >
                                <UserCheck className="h-3.5 w-3.5" />
                                <span>Enable</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleRemove(member)}
                              aria-label={`Remove ${member.email}`}
                              className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 text-xs font-semibold text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                            >
                              {isBusy ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="h-3.5 w-3.5" />
                              )}
                              <span>Remove</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-[#485563]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
