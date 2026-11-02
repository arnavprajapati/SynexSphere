import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  LogOut,
  Search,
  Filter,
  RefreshCw,
  MapPin,
  Calendar,
  Building2,
  GraduationCap,
  FolderOpen,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  FileText,
  Eye,
  Award,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import {
  governmentService,
  type IGovernmentChallenge,
  type GovernmentActionPayload,
} from '../../services/governmentService';
import { type IProposal } from '../../services/universityService';
import { JHARKHAND_DISTRICTS } from '../../data/jharkhandData';
import { GovernmentActionModal } from './components/GovernmentActionModal';
import { GovernmentProposalReviewModal } from './components/GovernmentProposalReviewModal';

type StatusFilterType = 'all' | 'pending' | 'in-progress' | 'open_for_bidding' | 'resolved';

export const GovernmentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Real backend challenges from core-service
  const [challenges, setChallenges] = useState<IGovernmentChallenge[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState<StatusFilterType>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [selectedDetail, setSelectedDetail] = useState<IGovernmentChallenge | null>(null);
  const [actionModalChallenge, setActionModalChallenge] = useState<IGovernmentChallenge | null>(null);
  const [reviewModalChallenge, setReviewModalChallenge] = useState<IGovernmentChallenge | null>(null);
  const [challengeProposals, setChallengeProposals] = useState<IProposal[]>([]);
  const [loadingProposals, setLoadingProposals] = useState<boolean>(false);
  const [submittingAction, setSubmittingAction] = useState<boolean>(false);
  const [submittingDecision, setSubmittingDecision] = useState<boolean>(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  // Fetch real challenges from backend
  const fetchChallenges = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      else setRefreshing(true);

      const data = await governmentService.getGovernmentChallenges();
      setChallenges(data || []);
    } catch (err: any) {
      console.error('Failed to load government challenges:', err);
      if (err?.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        navigate('/signup');
      } else {
        toast.error(
          err?.response?.data?.message || 'Unable to connect to Core Service at port 5002.'
        );
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  const handleLogout = () => {
    logout();
    navigate('/signup');
  };

  // Submit Pathway Action (Direct Govt or Open Call for University R&D)
  const handleExecuteAction = async (payload: GovernmentActionPayload) => {
    if (!actionModalChallenge) return;

    try {
      setSubmittingAction(true);
      const res = await governmentService.takeGovernmentAction(actionModalChallenge._id, payload);
      toast.success(res.message, { duration: 4000 });

      // Update challenge in state
      setChallenges((prev) =>
        prev.map((item) => (item._id === res.challenge._id ? res.challenge : item))
      );
      setActionModalChallenge(null);
    } catch (err: any) {
      console.error('Failed to submit government action:', err);
      toast.error(err?.response?.data?.message || 'Failed to submit government action');
    } finally {
      setSubmittingAction(false);
    }
  };

  // Open Proposals Review Modal for an open challenge
  const handleOpenReview = async (challenge: IGovernmentChallenge) => {
    setReviewModalChallenge(challenge);
    setLoadingProposals(true);
    try {
      const proposals = await governmentService.getProposalsForChallenge(challenge._id);
      setChallengeProposals(proposals || []);
    } catch (err: any) {
      console.error('Failed to load proposals:', err);
      toast.error(err?.response?.data?.message || 'Failed to fetch university proposals');
    } finally {
      setLoadingProposals(false);
    }
  };

  // Decide on a university proposal (Approve & Award or Reject)
  const handleProposalDecision = async (
    proposalId: string,
    decision: 'accepted' | 'rejected',
    feedback?: string
  ) => {
    try {
      setSubmittingDecision(true);
      const res = await governmentService.reviewProposal(proposalId, decision, feedback);
      toast.success(res.message, { duration: 4000 });

      // Update proposal state in modal
      setChallengeProposals((prev) =>
        prev.map((p) => (p._id === proposalId ? res.proposal : p))
      );

      // Update challenge in main list
      if (res.challenge) {
        setChallenges((prev) =>
          prev.map((item) => (item._id === res.challenge._id ? res.challenge : item))
        );
      }
    } catch (err: any) {
      console.error('Failed to review proposal:', err);
      toast.error(err?.response?.data?.message || 'Failed to record decision');
    } finally {
      setSubmittingDecision(false);
    }
  };

  // Real Calculated Dynamic Counts
  const totalCount = challenges.length;
  const pendingCount = challenges.filter(
    (c) => c.status === 'pending' || c.status === 'validated'
  ).length;
  const inProgressGovCount = challenges.filter(
    (c) => c.resolutionType === 'GOVERNMENT' || (c.status === 'in-progress' && !c.resolutionType)
  ).length;
  const openForBiddingCount = challenges.filter(
    (c) =>
      c.isOpenForBidding ||
      c.status === 'open_for_bidding' ||
      c.resolutionType === 'OPEN_FOR_PROPOSALS'
  ).length;
  const resolvedCount = challenges.filter((c) => c.status === 'resolved').length;

  // Filtered List
  const filteredChallenges = useMemo(() => {
    return challenges.filter((item) => {
      // Status filter
      if (statusFilter === 'pending') {
        if (item.status !== 'pending' && item.status !== 'validated') return false;
      } else if (statusFilter === 'in-progress') {
        if (item.resolutionType !== 'GOVERNMENT' && item.status !== 'in-progress') return false;
      } else if (statusFilter === 'open_for_bidding') {
        if (
          !item.isOpenForBidding &&
          item.status !== 'open_for_bidding' &&
          item.resolutionType !== 'OPEN_FOR_PROPOSALS'
        )
          return false;
      } else if (statusFilter === 'resolved') {
        if (item.status !== 'resolved') return false;
      }

      // District filter
      if (selectedDistrict !== 'ALL' && item.district !== selectedDistrict) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title?.toLowerCase().includes(q);
        const matchesDesc = item.description?.toLowerCase().includes(q);
        const matchesRef = item.referenceId?.toLowerCase().includes(q);
        const matchesCat = item.category?.toLowerCase().includes(q);
        const matchesDist = item.district?.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesRef && !matchesCat && !matchesDist) {
          return false;
        }
      }

      return true;
    });
  }, [challenges, statusFilter, selectedDistrict, searchQuery]);

  const userDisplayName = user?.name || user?.username || 'Government Official';
  const userInitials =
    (userDisplayName || 'GO')
      .split(' ')
      .filter(Boolean)
      .map((word: string) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'GO';

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-800 antialiased selection:bg-[#1A3A6B] selection:text-white">
      {/* ── Top Government Header Strip ─────────────────────── */}
      <div className="bg-[#1A3A6B] text-white text-[11px] px-4 md:px-8 py-1.5 flex items-center justify-between border-b border-[#0F2A4F]">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span className="font-bold tracking-wide">GOVERNMENT OF JHARKHAND</span>
          <span className="opacity-40 hidden sm:inline">|</span>
          <span className="text-white/80 hidden sm:inline">
            SYNEXSPHERE — Societal Problem-to-Solution Platform
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-white/70">
            State Problem Resolution & Academic Grant Directorate
          </span>
        </div>
      </div>

      {/* ── Modern Navbar ──────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 select-none group">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
                alt="SYNEXSPHERE"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-black tracking-tight leading-none text-lg">
                  <span className="text-[#1A3A6B]">SYNEX</span>
                  <span className="text-[#FF6B00]">SPHERE</span>
                </span>
                <span className="text-[9px] text-[#1A3A6B] font-bold tracking-wider uppercase">
                  Government Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Right Profile & Refresh Action */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => fetchChallenges(true)}
              disabled={refreshing || loading}
              title="Refresh Challenges"
              className="p-2 text-slate-600 hover:text-[#1A3A6B] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            {/* User Profile Chip */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1A3A6B] to-[#FF6B00] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {userInitials}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-gray-900 leading-tight truncate max-w-[150px]">
                  {userDisplayName}
                </span>
                <span className="text-[10px] font-semibold text-[#1A3A6B] uppercase tracking-wide">
                  Department Officer
                </span>
              </div>
              <button
                onClick={handleLogout}
                title="Logout"
                className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer ml-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content Area ────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Citizen Challenge Management & Allocation
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Validate citizen problems and choose between Direct Government Action or Open University R&D Bidding across Jharkhand.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>State Directorate Online</span>
          </div>
        </div>

        {/* ── Status Filter Tabs ── */}
        <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 flex-wrap">
          {/* Total */}
          <button
            onClick={() => setStatusFilter('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-[#1A3A6B] text-white shadow-xs ring-2 ring-[#1A3A6B]/20'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
            }`}
          >
            <span>Total</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
                statusFilter === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-800'
              }`}
            >
              {totalCount}
            </span>
          </button>

          {/* Pending */}
          <button
            onClick={() => setStatusFilter('pending')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              statusFilter === 'pending'
                ? 'bg-[#FF6B00] text-white shadow-xs ring-2 ring-[#FF6B00]/25'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                statusFilter === 'pending' ? 'bg-white animate-pulse' : 'bg-[#FF6B00]'
              }`}
            />
            <span>Pending Review</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
                statusFilter === 'pending' ? 'bg-white/20 text-white' : 'bg-orange-50 text-[#FF6B00]'
              }`}
            >
              {pendingCount}
            </span>
          </button>

          {/* Direct Govt Action */}
          <button
            onClick={() => setStatusFilter('in-progress')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              statusFilter === 'in-progress'
                ? 'bg-blue-600 text-white shadow-xs ring-2 ring-blue-600/25'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Govt Action</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
                statusFilter === 'in-progress' ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-800'
              }`}
            >
              {inProgressGovCount}
            </span>
          </button>

          {/* Open for University Proposals */}
          <button
            onClick={() => setStatusFilter('open_for_bidding')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              statusFilter === 'open_for_bidding'
                ? 'bg-purple-600 text-white shadow-xs ring-2 ring-purple-600/25'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Open for University R&D</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
                statusFilter === 'open_for_bidding' ? 'bg-white/20 text-white' : 'bg-purple-50 text-purple-800'
              }`}
            >
              {openForBiddingCount}
            </span>
          </button>

          {/* Resolved */}
          <button
            onClick={() => setStatusFilter('resolved')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              statusFilter === 'resolved'
                ? 'bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-700/25'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Resolved</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
                statusFilter === 'resolved' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {resolvedCount}
            </span>
          </button>
        </div>

        {/* ── Search & District Filter Toolbar ───────────────────────── */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, reference ID, category, or keyword..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3A6B] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* District Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full sm:w-56 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#1A3A6B] focus:bg-white transition-all cursor-pointer"
            >
              <option value="ALL">All Districts (24)</option>
              {JHARKHAND_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Content List ─────────────────────────────────────────── */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3 bg-white rounded-2xl border border-slate-200">
            <RefreshCw className="w-8 h-8 animate-spin text-[#1A3A6B]" />
            <p className="text-sm font-semibold">Loading citizen challenges...</p>
          </div>
        ) : filteredChallenges.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 p-6">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
              <FolderOpen className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-800">No Challenges Found</h3>
            <p className="text-xs text-slate-500 max-w-md mt-1">
              {searchQuery || selectedDistrict !== 'ALL' || statusFilter !== 'all'
                ? 'Try adjusting your search query, status tab, or district filter.'
                : 'No citizen challenges have been submitted yet in this category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredChallenges.map((challenge) => {
              const isDirectGov = challenge.resolutionType === 'GOVERNMENT';
              const isOpenForBidding =
                challenge.isOpenForBidding ||
                challenge.status === 'open_for_bidding' ||
                challenge.resolutionType === 'OPEN_FOR_PROPOSALS';
              const isAwardedUniv =
                challenge.resolutionType === 'UNIVERSITY' ||
                (challenge.assignedTo && challenge.assignedTo !== challenge.assignedDepartment);

              return (
                <div
                  key={challenge._id}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-lg transition-all duration-200 p-6 flex flex-col justify-between"
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100">
                        {challenge.referenceId || challenge._id.slice(-6).toUpperCase()}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {isOpenForBidding && (
                          <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full border border-purple-200 flex items-center gap-1">
                            <GraduationCap className="w-3 h-3" />
                            <span>Open for Bids</span>
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            challenge.urgency === 'critical'
                              ? 'bg-red-100 text-red-700'
                              : challenge.urgency === 'high'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {challenge.urgency} Urgency
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-black text-slate-900 leading-snug tracking-tight line-clamp-2">
                      {challenge.title}
                    </h3>

                    {/* Category & District Tags */}
                    <div className="flex items-center gap-2 flex-wrap mt-2 text-xs text-slate-500">
                      <span className="bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded">
                        {challenge.category}
                      </span>
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {challenge.district}
                        {challenge.block && `, ${challenge.block}`}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {new Date(challenge.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                      {challenge.description}
                    </p>

                    {/* Community Impact & Citizen Endorsements */}
                    {challenge.duplicateCount && challenge.duplicateCount > 0 ? (
                      <div className="mt-3.5 p-3 bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-amber-50/90 border border-amber-200/90 rounded-xl flex items-center justify-between gap-3 shadow-2xs">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 text-[#FF6B00]">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block leading-tight">
                              Community Impact: <strong className="text-[#FF6B00]">+{challenge.duplicateCount} Citizens</strong> co-reported this issue
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium">Multiple independent complaints filed from same locality</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200/80 shrink-0 tracking-wide">
                          High Priority
                        </span>
                      </div>
                    ) : null}

                    {/* Attached Images Thumbnail Row */}
                    {challenge.images && challenge.images.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        {challenge.images.map((imgUrl, i) => (
                          <button
                            key={i}
                            onClick={() => setPreviewImageUrl(imgUrl)}
                            className="w-12 h-12 rounded-lg border border-slate-200 overflow-hidden relative group cursor-pointer shadow-2xs hover:opacity-90"
                          >
                            <img
                              src={imgUrl}
                              alt="Proof"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Eye className="w-3.5 h-3.5 text-white" />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Resolution Status Banner */}
                    {isDirectGov && (
                      <div className="mt-3.5 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-blue-900">
                          <Building2 className="w-3.5 h-3.5 text-blue-600" />
                          <span>Direct Govt Dept:</span>
                          <span className="text-blue-700">
                            {challenge.assignedDepartment || challenge.assignedTo}
                          </span>
                        </div>
                        {challenge.governmentNotes && (
                          <p className="text-[11px] text-slate-600 mt-1 italic line-clamp-2">
                            "{challenge.governmentNotes}"
                          </p>
                        )}
                      </div>
                    )}

                    {isOpenForBidding && (
                      <div className="mt-3.5 p-2.5 rounded-lg bg-purple-50 border border-purple-200 text-xs flex items-center justify-between">
                        <div className="flex items-center gap-1.5 font-bold text-purple-900">
                          <GraduationCap className="w-4 h-4 text-purple-600" />
                          <span>Open for University R&D Proposals</span>
                        </div>
                        <span className="text-[11px] font-bold bg-purple-200/70 text-purple-800 px-2 py-0.5 rounded">
                          {challenge.proposalCount || 0} proposals
                        </span>
                      </div>
                    )}

                    {isAwardedUniv && !isOpenForBidding && (
                      <div className="mt-3.5 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                          <Award className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Awarded University:</span>
                          <span className="text-emerald-700">{challenge.assignedTo}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <button
                      onClick={() => setSelectedDetail(challenge)}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {/* If Open for proposals or has proposals submitted */}
                      {(isOpenForBidding || (challenge.proposalCount && challenge.proposalCount > 0)) && (
                        <button
                          onClick={() => handleOpenReview(challenge)}
                          className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>Review Proposals ({challenge.proposalCount || 0})</span>
                        </button>
                      )}

                      <button
                        onClick={() => setActionModalChallenge(challenge)}
                        className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                      >
                        <span>Take Action</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Government Action Modal (Option 1: Direct Govt Dept vs Option 2: Open Call for All Universities) ── */}
      {actionModalChallenge && (
        <GovernmentActionModal
          challenge={actionModalChallenge}
          onClose={() => setActionModalChallenge(null)}
          onSubmit={handleExecuteAction}
          submitting={submittingAction}
        />
      )}

      {/* ── Government University Proposal Review Modal (Award Grant Decision) ── */}
      {reviewModalChallenge && (
        <GovernmentProposalReviewModal
          challenge={reviewModalChallenge}
          proposals={challengeProposals}
          loading={loadingProposals}
          onClose={() => setReviewModalChallenge(null)}
          onDecision={handleProposalDecision}
          decisionLoading={submittingDecision}
        />
      )}

            {/* ── Full-Screen Detail Modal Workspace ─────────────────────────────────────────── */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-slate-100 flex flex-col overflow-hidden animate-in fade-in duration-150">
          {/* Top Full-Screen Navigation Header */}
          <header className="bg-white border-b border-slate-200/90 px-6 sm:px-8 py-3.5 flex items-center justify-between shrink-0 shadow-2xs">
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              <button
                onClick={() => setSelectedDetail(null)}
                className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Challenges</span>
              </button>

              <div className="h-4 w-px bg-slate-200 hidden sm:block" />

              <span className="text-xs font-mono font-bold text-[#1A3A6B] bg-blue-50 text-[#1A3A6B] px-2.5 py-1 rounded-lg border border-blue-100">
                {selectedDetail.referenceId || selectedDetail._id.slice(-6).toUpperCase()}
              </span>

              <span
                className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                  selectedDetail.urgency === 'critical'
                    ? 'bg-red-100 text-red-700 border border-red-200'
                    : selectedDetail.urgency === 'high'
                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {selectedDetail.urgency} Urgency
              </span>

              <span className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                {selectedDetail.category}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  const item = selectedDetail;
                  setSelectedDetail(null);
                  setActionModalChallenge(item);
                }}
                className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white px-4 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <span>Take Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setSelectedDetail(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="Close View"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Full Screen Scrollable Workspace */}
          <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pb-10">
              
              {/* Left Column (Primary Problem Dossier) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Title & Submission Meta */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Citizen Problem Title
                    </span>
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                      {selectedDetail.title}
                    </h1>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1.5 text-slate-900">
                        <FileText className="w-4 h-4 text-[#1A3A6B]" />
                        Primary Problem Statement & Citizen Description
                      </span>
                      <span className="text-[11px] text-slate-400 font-normal">
                        Reported {new Date(selectedDetail.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </span>
                    <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200/70 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {selectedDetail.description}
                    </div>
                  </div>
                </div>

                {/* Jurisdictional & Geographic Details */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FF6B00]" />
                    Geographic & Jurisdictional Details
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                      <span className="text-slate-400 block text-[11px] font-medium">District & Block</span>
                      <span className="font-bold text-slate-900 mt-0.5 text-sm block">
                        {selectedDetail.district} {selectedDetail.block ? `(${selectedDetail.block})` : ''}
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                      <span className="text-slate-400 block text-[11px] font-medium">Village / Ward / PIN</span>
                      <span className="font-bold text-slate-900 mt-0.5 text-sm block">
                        {selectedDetail.village || 'N/A'} {selectedDetail.pinCode ? `(${selectedDetail.pinCode})` : ''}
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                      <span className="text-slate-400 block text-[11px] font-medium">Reporting Citizen</span>
                      <span className="font-bold text-slate-900 mt-0.5 text-sm block">
                        {selectedDetail.submittedBy?.name || 'Verified Citizen'}
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                      <span className="text-slate-400 block text-[11px] font-medium">Current Status</span>
                      <span className="font-bold text-slate-900 mt-0.5 text-sm block capitalize">
                        {selectedDetail.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Evidence Photos */}
                {selectedDetail.images && selectedDetail.images.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                      Primary Evidence Photos ({selectedDetail.images.length})
                    </span>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {selectedDetail.images.map((img, i) => (
                        <div
                          key={i}
                          onClick={() => setPreviewImageUrl(img)}
                          className="aspect-video rounded-xl border border-slate-200 overflow-hidden relative group cursor-pointer shadow-2xs hover:border-[#1A3A6B] transition-all bg-slate-50"
                        >
                          <img
                            src={img}
                            alt="Evidence"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Eye className="w-5 h-5 text-white" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column (Citizen Co-Reports & Timeline) */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col h-full space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#FF6B00]" />
                      <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Citizen Co-Reports
                      </span>
                    </div>
                    <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-orange-50 text-[#FF6B00] border border-orange-200/80">
                      +{selectedDetail.linkedReports?.length || 0} Submissions
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Independent corroborating reports submitted by other citizens from the same locality.
                  </p>

                  {/* Co-reports List */}
                  <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
                    {selectedDetail.linkedReports && selectedDetail.linkedReports.length > 0 ? (
                      selectedDetail.linkedReports.map((report, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-xl space-y-2 text-xs hover:border-slate-300 transition-all"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-900 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                              {report.citizenName || 'Verified Citizen'}
                            </span>
                            <span className="text-slate-400 font-medium">
                              {new Date(report.submittedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>

                          {report.village && (
                            <div className="text-[11px] text-slate-600 font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{report.village} {report.block ? `(${report.block})` : ''}</span>
                            </div>
                          )}

                          <p className="text-slate-700 italic leading-relaxed bg-white p-3 rounded-lg border border-slate-200/60 shadow-2xs">
                            "{report.description}"
                          </p>

                          {report.images && report.images.length > 0 && (
                            <div className="flex items-center gap-2 pt-1">
                              {report.images.map((img, imgIdx) => (
                                <img
                                  key={imgIdx}
                                  src={img}
                                  alt="Report Evidence"
                                  onClick={() => setPreviewImageUrl(img)}
                                  className="w-12 h-12 object-cover rounded-lg border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="py-16 flex flex-col items-center justify-center text-center text-slate-400">
                        <Users className="w-10 h-10 text-slate-300 mb-2 stroke-[1.5]" />
                        <span className="text-sm font-bold text-slate-700">Single Citizen Grievance</span>
                        <p className="text-xs text-slate-400 max-w-xs mt-1">
                          No additional co-reports filed for this issue yet. Any matching reports from citizens will appear here automatically.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </main>

          {/* Full Screen Bottom Status Bar */}
          <footer className="bg-white border-t border-slate-200/90 px-6 sm:px-8 py-3.5 flex items-center justify-between shrink-0 shadow-2xs">
            <span className="text-xs text-slate-500 font-medium">
              Official Government Action Console • State Directorate of Higher & Technical Education
            </span>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setSelectedDetail(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              >
                Close View
              </button>

              <button
                onClick={() => {
                  const item = selectedDetail;
                  setSelectedDetail(null);
                  setActionModalChallenge(item);
                }}
                className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white px-5 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer hover:shadow-md"
              >
                <span>Take Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </footer>
        </div>
      )}

      {/* ── Image Lightbox ────────────────────────────────────────── */}
      {previewImageUrl && (
        <div
          onClick={() => setPreviewImageUrl(null)}
          className="fixed inset-0 z-60 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={previewImageUrl}
              alt="Proof Preview"
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <button
              onClick={() => setPreviewImageUrl(null)}
              className="absolute top-3 right-3 p-2 bg-black/60 text-white rounded-full hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GovernmentDashboard;
