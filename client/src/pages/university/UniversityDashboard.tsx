import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LogOut,
  Search,
  Filter,
  RefreshCw,
  FolderOpen,
  FileText,
  AlertTriangle,
  Settings,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import {
  universityService,
  type IOpenChallenge,
  type IProposal,
} from '../../services/universityService';
import { JHARKHAND_DISTRICTS } from '../../data/jharkhandData';
import { UniversityMetrics } from './components/UniversityMetrics';
import { UniversityChallengeCard } from './components/UniversityChallengeCard';
import { UniversityProfileModal } from './components/UniversityProfileModal';
import { UniversityEvidenceModal } from './components/UniversityEvidenceModal';
import { TeamFormationModal } from './components/TeamFormationModal';
import { TeamWorkspace } from '../../components/portal/TeamWorkspace';
import CustomSelect from '../../components/common/CustomSelect';
import { teamService } from '../../services/teamService';
import { TEAM_STATUS_META, type SupportOffer, type Team } from '../../types/collaboration';

export const UniversityDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();

  // Tab state
  const [activeTab, setActiveTab] = useState<'open_challenges' | 'teams' | 'my_proposals'>('open_challenges');
  const [teams, setTeams] = useState<Team[]>([]);
  const [pendingOffers, setPendingOffers] = useState<SupportOffer[]>([]);
  const [openTeamId, setOpenTeamId] = useState<string | null>(null);
  const [teamChallenge, setTeamChallenge] = useState<IOpenChallenge | null>(null);

  // Challenges & Proposals state
  const [challenges, setChallenges] = useState<IOpenChallenge[]>([]);
  const [myProposals, setMyProposals] = useState<IProposal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Filters
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('ALL');

  // Evidence Modal
  const [selectedEvidenceChallenge, setSelectedEvidenceChallenge] = useState<IOpenChallenge | null>(null);

  // University Institutional Profile Onboarding
  const [showProfileSetup, setShowProfileSetup] = useState<boolean>(!user?.institutionName);
  const [savingProfile, setSavingProfile] = useState<boolean>(false);
  const [profileForm, setProfileForm] = useState({
    institutionName: user?.institutionName || '',
    department: user?.department || 'Center for Innovation & Research (R&D Cell)',
    aisheCode: user?.aisheCode || '',
    phone: user?.phone || '',
    designation: user?.designation || 'Head of Research / Nodal Officer',
  });

  // Sync profileForm if user changes
  useEffect(() => {
    if (user?.institutionName) {
      setProfileForm((prev) => ({
        ...prev,
        institutionName: user.institutionName || prev.institutionName,
        department: user.department || prev.department,
        aisheCode: user.aisheCode || prev.aisheCode,
        phone: user.phone || prev.phone,
        designation: user.designation || prev.designation,
      }));
    } else {
      setShowProfileSetup(true);
    }
  }, [user]);

  // Fetch Open Challenges
  const fetchData = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      else setRefreshing(true);

      const [challengesData, proposalsData, teamsData, offersData] = await Promise.all([
        universityService.getOpenChallenges(),
        universityService.getMyProposals().catch(() => []),
        teamService.getMyTeams().catch(() => []),
        teamService.getUniversityOffers().catch(() => []),
      ]);

      setTeams(teamsData || []);
      setPendingOffers((offersData || []).filter((offer) => offer.status === 'offered'));

      setChallenges(challengesData || []);
      setMyProposals(proposalsData || []);
    } catch (err: any) {
      console.error('Failed to load university portal data:', err);
      if (err?.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        navigate('/signup');
      } else {
        toast.error(err?.response?.data?.message || 'Unable to load open challenges.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogout = () => {
    logout();
    navigate('/signup');
  };

  // Save Institutional Profile
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm.institutionName.trim()) {
      toast.error('Please enter your University / College Name');
      return;
    }

    setSavingProfile(true);
    try {
      const res = await updateProfile(profileForm);
      if (res.success) {
        toast.success(res.message || 'University Profile successfully registered!', {
          icon: '🎓',
          duration: 4000,
        });
        setShowProfileSetup(false);
      } else {
        toast.error(res.message || 'Failed to update profile');
      }
    } finally {
      setSavingProfile(false);
    }
  };

  // Proposal Click Action
  const handleSubmitProposalClick = (challenge: IOpenChallenge) => {
    if (!user?.institutionName) {
      setShowProfileSetup(true);
      toast('Please register your University Name first', { icon: '🏛️' });
      return;
    }

    setTeamChallenge(challenge);
  };

  const openTeam = (teamId: string) => {
    setOpenTeamId(teamId);
    setActiveTab('teams');
  };

  // Filtered Open Challenges
  const filteredChallenges = useMemo(() => {
    return challenges.filter((c) => {
      const matchDistrict = selectedDistrict === 'ALL' || c.district === selectedDistrict;
      const matchUrgency = selectedUrgency === 'ALL' || c.urgency?.toLowerCase() === selectedUrgency.toLowerCase();
      const matchSearch =
        !searchQuery.trim() ||
        c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.referenceId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.district?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchDistrict && matchUrgency && matchSearch;
    });
  }, [challenges, selectedDistrict, selectedUrgency, searchQuery]);

  // Metrics
  const metrics = useMemo(() => {
    const totalOpen = challenges.length;
    const mySubmitted = myProposals.length;
    const awarded = myProposals.filter((p) => p.status === 'accepted').length;
    const underReview = myProposals.filter((p) => p.status === 'submitted' || p.status === 'under_review').length;
    return { totalOpen, mySubmitted, awarded, underReview };
  }, [challenges, myProposals]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col font-sans">
      {/* Top Govt / State Bar */}
      <div className="bg-[#1A3A6B] text-white text-xs px-4 md:px-8 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold tracking-wide">STATE ACADEMIC R&D INNOVATION DIRECTORY</span>
          <span className="opacity-40">|</span>
          <span className="text-white/80">Government of Jharkhand — Higher & Technical Education</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <button
            onClick={() => setShowProfileSetup(true)}
            className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-white hover:underline cursor-pointer"
          >
            <Settings size={13} className="text-[#FF6B00]" />
            <span>Profile: <strong>{user?.institutionName || 'Setup University'}</strong></span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-white/90 hover:text-white hover:underline cursor-pointer"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 select-none">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
                alt="SYNEXSPHERE"
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold tracking-tight leading-none text-base">
                  <span className="text-[#1A3A6B]">SYNEX</span>
                  <span className="text-[#FF6B00]">SPHERE</span>
                </span>
                <span className="text-[7.5px] text-[#1A3A6B] font-bold tracking-wider uppercase">
                  University R&D Portal
                </span>
              </div>
            </Link>

            {/* Quick Navigation Tabs */}
            <div className="hidden md:flex items-center gap-1 ml-6 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('open_challenges')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'open_challenges'
                    ? 'bg-white text-[#1A3A6B] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Open State Challenges ({metrics.totalOpen})
              </button>
              <button
                onClick={() => setActiveTab('teams')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'teams'
                    ? 'bg-white text-[#1A3A6B] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Teams & Projects ({teams.length})
              </button>
              <button
                onClick={() => setActiveTab('my_proposals')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'my_proposals'
                    ? 'bg-white text-[#1A3A6B] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                My Submitted Proposals ({metrics.mySubmitted})
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchData(true)}
              disabled={refreshing}
              className="p-2 text-slate-500 hover:text-[#1A3A6B] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              title="Refresh Challenges"
            >
              <RefreshCw size={17} className={refreshing ? 'animate-spin text-[#1A3A6B]' : ''} />
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#1A3A6B] text-white flex items-center justify-center font-bold text-xs">
                {user?.institutionName ? user.institutionName.slice(0, 2).toUpperCase() : 'UN'}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-bold text-slate-800 line-clamp-1 max-w-[140px]">
                  {user?.institutionName || 'Setup University'}
                </span>
                <span className="text-[10px] text-slate-500 font-medium">RESEARCH PARTNER</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Incomplete Notice Banner */}
      {!user?.institutionName && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-xs text-amber-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} className="text-amber-600 shrink-0" />
            <span>
              <strong>Action Required:</strong> Please register your College / University name so your institution can participate in state R&D calls.
            </span>
          </div>
          <button
            onClick={() => setShowProfileSetup(true)}
            className="px-3 py-1 bg-[#1A3A6B] text-white font-bold rounded-lg text-xs shrink-0 hover:bg-[#0F2A4F] cursor-pointer"
          >
            Register College Name
          </button>
        </div>
      )}

      {/* Mobile Tab Toggle */}
      <div className="md:hidden flex bg-white border-b border-slate-200 px-4 py-2 gap-2">
        <button
          onClick={() => setActiveTab('open_challenges')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg ${
            activeTab === 'open_challenges' ? 'bg-[#1A3A6B] text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          Open Bids ({metrics.totalOpen})
        </button>
        <button
          onClick={() => setActiveTab('teams')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg ${
            activeTab === 'teams' ? 'bg-[#1A3A6B] text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          Teams ({teams.length})
        </button>
        <button
          onClick={() => setActiveTab('my_proposals')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg ${
            activeTab === 'my_proposals' ? 'bg-[#1A3A6B] text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          My Proposals ({metrics.mySubmitted})
        </button>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex-1 w-full space-y-6">
        {/* KPI Metric Cards */}
        <UniversityMetrics metrics={metrics} />

        {/* TAB 1: OPEN CHALLENGES FOR BIDDING */}
        {activeTab === 'open_challenges' && (
          <div className="space-y-4">
            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search challenges by title, district, category or ID..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1A3A6B]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <CustomSelect
                  variant="pill"
                  prefix={
                    <>
                      <Filter size={13} className="text-slate-500 flex-shrink-0" />
                      <span className="font-semibold text-slate-600 hidden sm:inline">District:</span>
                    </>
                  }
                  value={selectedDistrict}
                  onChange={setSelectedDistrict}
                  options={[
                    { value: 'ALL', label: 'All Districts (24)' },
                    ...JHARKHAND_DISTRICTS.map((d) => ({ value: d, label: d })),
                  ]}
                />

                <CustomSelect
                  variant="pill"
                  value={selectedUrgency}
                  onChange={setSelectedUrgency}
                  options={[
                    { value: 'ALL', label: 'All Urgencies' },
                    { value: 'critical', label: 'Critical' },
                    { value: 'high', label: 'High' },
                    { value: 'medium', label: 'Medium' },
                  ]}
                />
              </div>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
                <RefreshCw size={28} className="animate-spin text-[#1A3A6B] mx-auto" />
                <p className="text-sm font-semibold text-slate-700">
                  Fetching open challenges published by Directorate...
                </p>
              </div>
            ) : filteredChallenges.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center space-y-1.5">
                <FolderOpen size={34} className="text-slate-300 mx-auto" />
                <h4 className="text-sm font-bold text-slate-800">No Open Challenges Yet</h4>
                <p className="text-xs text-slate-500">
                  Challenges published by the Government will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredChallenges.map((ch) => (
                  <UniversityChallengeCard
                    key={ch._id}
                    challenge={ch}
                    onViewDetails={(c) => setSelectedEvidenceChallenge(c)}
                    onSubmitProposal={handleSubmitProposalClick}
                    onOpenTeam={openTeam}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: TEAMS & PROJECTS */}
        {activeTab === 'teams' &&
          (openTeamId ? (
            <TeamWorkspace teamId={openTeamId} onBack={() => setOpenTeamId(null)} onChanged={() => fetchData(true)} />
          ) : teams.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-2">
              <Users size={40} className="text-slate-300 mx-auto" />
              <h4 className="text-base font-bold text-slate-800">No Teams Formed Yet</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Accept an open challenge to form a faculty and student team. The team drafts the proposal here before it goes to the Government.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingOffers.length > 0 && (
                <div className="bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-2xl px-4 py-3 text-xs text-slate-700">
                  <strong className="text-[#1A3A6B]">{pendingOffers.length} industry support offer(s)</strong> are waiting for
                  your decision. Open the project and go to Industry Support.
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teams.map((team) => {
                  const challenge = typeof team.challengeId === 'object' ? team.challengeId : null;
                  const offerCount = pendingOffers.filter(
                    (offer) => (typeof offer.proposalId === 'string' ? offer.proposalId : offer.proposalId._id) === team.proposalId
                  ).length;
                  return (
                    <div key={team._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                          {challenge?.referenceId || 'CHALLENGE'}
                        </span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${TEAM_STATUS_META[team.status].className}`}>
                          {TEAM_STATUS_META[team.status].label}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{team.name}</h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{challenge?.title}</p>
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                        <span className="text-xs text-slate-500">
                          {team.members.length} members
                          {offerCount > 0 ? ` - ${offerCount} offer(s) pending` : ''}
                        </span>
                        <button
                          onClick={() => setOpenTeamId(team._id)}
                          className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                        >
                          Open Workspace
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

        {/* TAB 2: MY SUBMITTED PROPOSALS */}
        {activeTab === 'my_proposals' && (
          <div className="space-y-4">
            {myProposals.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
                <FileText size={40} className="text-slate-300 mx-auto" />
                <h4 className="text-base font-bold text-slate-800">No Proposals Submitted Yet</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Browse open challenges under the "Open State Challenges" tab to review published citizen challenges.
                </p>
                <button
                  onClick={() => setActiveTab('open_challenges')}
                  className="mt-2 bg-[#1A3A6B] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Browse Open Challenges
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {myProposals.map((prop) => (
                  <div
                    key={prop._id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 font-mono">
                          {typeof prop.challengeId === 'object' && prop.challengeId ? (prop.challengeId as any).referenceId : 'BID PROPOSAL'}
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            prop.status === 'accepted'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : prop.status === 'rejected'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {prop.status === 'accepted' ? 'Grant Awarded' : prop.status.replace('_', ' ')}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900">{prop.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2">{prop.executiveSummary}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* University Institutional Setup Modal */}
      <UniversityProfileModal
        isOpen={showProfileSetup}
        onClose={() => setShowProfileSetup(false)}
        form={profileForm}
        setForm={setProfileForm}
        onSave={handleSaveProfile}
        saving={savingProfile}
        canDismiss={Boolean(user?.institutionName)}
      />

      {teamChallenge && (
        <TeamFormationModal
          challenge={teamChallenge}
          onClose={() => setTeamChallenge(null)}
          onCreated={(team) => {
            setTeamChallenge(null);
            fetchData(true);
            openTeam(team._id);
          }}
        />
      )}

      {/* Challenge Evidence / Detail Modal */}
      <UniversityEvidenceModal
        challenge={selectedEvidenceChallenge}
        onClose={() => setSelectedEvidenceChallenge(null)}
      />
    </div>
  );
};

export default UniversityDashboard;
