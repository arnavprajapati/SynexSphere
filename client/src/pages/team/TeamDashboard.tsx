import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ClipboardList, FlaskConical, RefreshCw, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { teamService } from '../../services/teamService';
import { MEMBER_ROLE_LABELS, TEAM_STATUS_META, apiError, type Team } from '../../types/collaboration';
import {
  Badge,
  Card,
  EmptyState,
  MetricCard,
  Modal,
  PortalShell,
  inputClass,
  labelClass,
  primaryButton,
} from '../../components/portal/PortalShell';
import { TeamWorkspace } from '../../components/portal/TeamWorkspace';

const challengeOf = (team: Team) => (typeof team.challengeId === 'object' ? team.challengeId : null);

const TeamDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const isFaculty = user?.role === 'faculty';

  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [openTeamId, setOpenTeamId] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name ?? '',
    institutionName: user?.institutionName ?? '',
    department: user?.department ?? '',
  });

  const handleLogout = useCallback(() => {
    logout();
    navigate('/signup');
  }, [logout, navigate]);

  const load = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      try {
        setTeams(await teamService.getMyTeams());
      } catch (err) {
        if ((err as { response?: { status?: number } })?.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          handleLogout();
        } else {
          toast.error(apiError(err, 'Unable to load your teams'));
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [handleLogout]
  );

  useEffect(() => {
    load();
  }, [load]);

  const metrics = useMemo(
    () => ({
      total: teams.length,
      drafting: teams.filter((t) => t.status === 'forming').length,
      review: teams.filter((t) => t.status === 'proposal_submitted').length,
      active: teams.filter((t) => t.status === 'active').length,
    }),
    [teams]
  );

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name.trim()) return toast.error('Please enter your name');
    setSavingProfile(true);
    try {
      const res = await updateProfile(profile);
      if (res.success) {
        toast.success('Profile updated');
        setShowProfile(false);
      } else {
        toast.error(res.message || 'Failed to update profile');
      }
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <PortalShell
      stripTitle="STATE ACADEMIC R&D INNOVATION DIRECTORY"
      stripSubtitle="Faculty and Student Research Workspace"
      portalLabel="Research Workspace"
      tabs={[{ id: 'teams', label: `My Teams (${teams.length})` }]}
      activeTab="teams"
      onTabChange={() => setOpenTeamId(null)}
      userLabel={user?.name || user?.email || 'Researcher'}
      userCaption={isFaculty ? 'Faculty' : 'Student'}
      onProfile={() => setShowProfile(true)}
      onRefresh={() => load(true)}
      refreshing={refreshing}
      onLogout={handleLogout}
    >
      {openTeamId ? (
        <TeamWorkspace teamId={openTeamId} onBack={() => setOpenTeamId(null)} onChanged={() => load(true)} />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <MetricCard label="My Teams" value={metrics.total} hint="Active research groups" tone="navy" icon={<Users size={18} aria-hidden="true" />} />
            <MetricCard label="Drafting Proposal" value={metrics.drafting} hint="In student/mentor stage" tone="orange" icon={<ClipboardList size={18} aria-hidden="true" />} />
            <MetricCard label="Under Review" value={metrics.review} hint="Submitted to Directorate" tone="amber" icon={<RefreshCw size={18} aria-hidden="true" />} />
            <MetricCard label="Awarded Projects" value={metrics.active} hint="Approved for prototype" tone="emerald" icon={<Award size={18} aria-hidden="true" />} />
          </div>

          {loading ? (
            <Card className="p-12 text-center space-y-3">
              <RefreshCw size={26} className="animate-spin text-[#1A3A6B] mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700">Loading your teams...</p>
            </Card>
          ) : teams.length === 0 ? (
            <EmptyState icon={<FlaskConical size={40} aria-hidden="true" />} title="You are not part of any team yet">
              <div className="space-y-2">
                <p>
                  Your university&apos;s nodal officer will add you to a research team once a challenge is accepted.
                </p>
                <p className="text-xs bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 text-slate-600 inline-block">
                  You will be notified at{' '}
                  <strong className="text-[#1A3A6B]">{user?.email}</strong>
                  {' '}when you are added.
                </p>
              </div>
            </EmptyState>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teams.map((team) => {
                const challenge = challengeOf(team);
                const me = team.members.find((m) => m.email === user?.email?.toLowerCase());
                const status = TEAM_STATUS_META[team.status];
                return (
                  <Card key={team._id} className="p-5 flex flex-col gap-3 hover:border-[#1A3A6B]/40 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                        {challenge?.referenceId ?? 'CHALLENGE'}
                      </span>
                      <Badge className={status.className}>{status.label}</Badge>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{team.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{challenge?.title}</p>
                    </div>
                    <div className="text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-1 pt-2 border-t border-slate-100">
                      <span>{team.universityName}</span>
                      <span>{team.members.length} members</span>
                      {me && <span className="font-bold text-slate-700">You: {MEMBER_ROLE_LABELS[me.role]}</span>}
                    </div>
                    <button type="button" className={`${primaryButton} self-end`} onClick={() => setOpenTeamId(team._id)}>
                      Open workspace
                    </button>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}

      {showProfile && (
        <Modal title="Your profile" subtitle={user?.email} onClose={() => setShowProfile(false)}>
          <form onSubmit={saveProfile} className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="profile-name">Full name</label>
              <input id="profile-name" className={inputClass} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="profile-institution">University / college</label>
              <input
                id="profile-institution"
                className={inputClass}
                value={profile.institutionName}
                onChange={(e) => setProfile({ ...profile, institutionName: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="profile-department">Department</label>
              <input
                id="profile-department"
                className={inputClass}
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className={primaryButton} disabled={savingProfile}>
                Save profile
              </button>
            </div>
          </form>
        </Modal>
      )}
    </PortalShell>
  );
};

export default TeamDashboard;
