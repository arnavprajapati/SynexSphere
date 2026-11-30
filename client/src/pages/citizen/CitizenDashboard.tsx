import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import {
  challengeService,
  type IChallenge,
  type CreateChallengePayload,
} from '../../services/challengeService';
import {
  JHARKHAND_DISTRICTS,
  PROBLEM_CATEGORIES,
} from '../../data/jharkhandData';
import {
  CitizenNavbar,
  CitizenTabControls,
  CitizenFilterPills,
  CitizenSubmitForm,
  CitizenChallengeCard,
  CitizenAuditView,
  CitizenImageLightbox,
} from './components';

type TabType = 'history' | 'create' | 'audit';

const CitizenDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Active Main Tab: 'history' | 'create' | 'audit'
  const [activeTab, setActiveTab] = useState<TabType>('history');

  // Real backend challenges from core-service
  const [challenges, setChallenges] = useState<IChallenge[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [selectedDetail, setSelectedDetail] = useState<IChallenge | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  // Status Filter: Total ('all'), Open ('open'), Closed ('closed')
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'closed'>('all');

  // Selected Images (Max 3)
  const [selectedImages, setSelectedImages] = useState<File[]>([]);

  // Form State
  const initialForm: CreateChallengePayload = {
    title: 'Raat ke time residential areas mein visibility ki problem',
    category: PROBLEM_CATEGORIES[0].name,
    description: 'Hamare locality mein shaam hone ke baad roads par chalna kaafi difficult ho jaata hai. Public lighting ka system kai jagah kaam nahi kar raha, jiski wajah se pedestrians aur bike se travel karne wale logon ko raasta clearly dikhai nahi deta. Office se late aane wale residents ko bhi kaafi pareshani hoti hai aur crime ka khatra bhi badh gaya hai.',
    urgency: 'high',
    district: JHARKHAND_DISTRICTS[2],
    block: 'Golmuri-cum-Jugsalai',
    village: 'Jugsalai Ward 12 (831006)',
    pinCode: '831006',
  };

  const [formData, setFormData] = useState(initialForm);

  // Fetch real challenges from core-service
  const fetchChallenges = useCallback(
    async (isSilent = false) => {
      try {
        if (!isSilent) setLoading(true);
        else setRefreshing(true);

        const data = await challengeService.getMyChallenges();
        setChallenges(data);
      } catch (err: any) {
        console.error('Failed to load challenges:', err);
        if (err?.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          logout();
          navigate('/signup');
        } else {
          toast.error(
            err?.response?.data?.message ||
              'Unable to connect to Core Service at port 5002.'
          );
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [logout, navigate]
  );

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  const handleLogout = () => {
    logout();
    navigate('/signup');
  };

  // Status counts (Total, Open, Closed)
  const totalCount = challenges.length;
  const openCount = challenges.filter((c) => c.status !== 'resolved').length;
  const closedCount = challenges.filter((c) => c.status === 'resolved').length;

  // Filtered challenges list
  const filteredChallenges = useMemo(() => {
    return challenges.filter((item) => {
      if (statusFilter === 'open') {
        return item.status !== 'resolved';
      } else if (statusFilter === 'closed') {
        return item.status === 'resolved';
      }
      return true;
    });
  }, [challenges, statusFilter]);

  // Form Submit Handler
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Please enter a problem title');
      return;
    }
    if (formData.title.trim().length < 5) {
      toast.error('Problem title must be at least 5 characters');
      return;
    }
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      toast.error(
        'Please describe the problem with at least 15 characters to help researchers.'
      );
      return;
    }

    try {
      setSubmitting(true);
      const res = await challengeService.createChallenge({
        title: formData.title.trim(),
        category: formData.category,
        description: formData.description.trim(),
        urgency: formData.urgency,
        district: formData.district,
        block: formData.block?.trim() || undefined,
        village: formData.village?.trim() || undefined,
        pinCode: formData.pinCode?.trim() || undefined,
        images: selectedImages,
      });

      toast.success(
        `Challenge Submitted! Assigned Reference: ${res.challenge.referenceId}`,
        {
          duration: 5000,
          
        }
      );

      // Update challenges list & switch to history tab
      setChallenges((prev) => [res.challenge, ...prev]);
      setFormData(initialForm);
      setSelectedImages([]);
      setActiveTab('history');
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Failed to submit challenge. Please try again.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData(initialForm);
    setSelectedImages([]);
    toast('Form cleared');
  };

  // User display info
  const userDisplayName = user?.name || user?.email?.split('@')[0] || 'Citizen';
  const userInitials = (user?.name || user?.email || 'CZ')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col font-sans text-slate-800">
      {/* ── Top Navbar & Gov Header ─────────────────────────── */}
      <CitizenNavbar
        userDisplayName={userDisplayName}
        userInitials={userInitials}
        onLogout={handleLogout}
        onReportClick={() => setActiveTab('create')}
      />

      {/* ── Main Workspace Body ──────────────────────────────── */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-8 py-6 space-y-6">
        {/* ── Segmented Control Tab Switcher (Centered) ─────── */}
        {activeTab !== 'audit' && (
          <CitizenTabControls
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onRefresh={() => fetchChallenges(true)}
            refreshing={refreshing}
          />
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* TAB 1: SUBMIT A PROBLEM (WITH CLOUDINARY IMAGES)      */}
        {/* ══════════════════════════════════════════════════════ */}
        {activeTab === 'create' && (
          <CitizenSubmitForm
            formData={formData}
            setFormData={setFormData}
            selectedImages={selectedImages}
            setSelectedImages={setSelectedImages}
            submitting={submitting}
            onSubmit={handleFormSubmit}
            onReset={handleResetForm}
          />
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* TAB 2: MY CHALLENGES TRACKER (CLEAN & DISTINCT)       */}
        {/* ══════════════════════════════════════════════════════ */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            {/* ── Top Status Filter Pills (Total / Open / Closed) ─ */}
            <CitizenFilterPills
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              totalCount={totalCount}
              openCount={openCount}
              closedCount={closedCount}
            />

            {/* ── Challenge Cards List (Distinct Civic Ledger) ─── */}
            {loading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse space-y-3"
                  >
                    <div className="h-5 bg-gray-200 rounded w-1/4" />
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-20 bg-gray-100 rounded w-full" />
                  </div>
                ))}
              </div>
            ) : filteredChallenges.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center max-w-md mx-auto shadow-xs">
                <div className="w-14 h-14 bg-orange-50 text-[#FF6B00] rounded-full flex items-center justify-center mx-auto mb-3">
                  <FolderOpen className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-gray-900">
                  {challenges.length === 0
                    ? 'No Challenges Reported Yet'
                    : 'No Matching Challenges Found'}
                </h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {challenges.length === 0
                    ? 'Be the voice of your community. Submit local challenges and help build better infrastructure and stronger governance in Jharkhand.'
                    : 'No challenges found for the selected status filter.'}
                </p>
                {challenges.length === 0 && (
                  <button
                    onClick={() => setActiveTab('create')}
                    className="mt-4 bg-[#FF6B00] hover:bg-[#E55F00] text-white text-xs font-bold px-5 py-2 rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    Submit Your First Challenge
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredChallenges.map((ch) => (
                  <CitizenChallengeCard
                    key={ch._id}
                    challenge={ch}
                    userDisplayName={userDisplayName}
                    onOpenDetail={(challenge) => {
                      setSelectedDetail(challenge);
                      setActiveTab('audit');
                    }}
                    onPreviewImage={(imgUrl) => setPreviewImageUrl(imgUrl)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════ */}
        {/* TAB 3: FULL PROBLEM-TO-SOLUTION AUDIT LIFECYCLE PAGE   */}
        {/* ══════════════════════════════════════════════════════ */}
        {activeTab === 'audit' && selectedDetail && (
          <CitizenAuditView
            challenge={selectedDetail}
            userDisplayName={userDisplayName}
            onBack={() => {
              setSelectedDetail(null);
              setActiveTab('history');
            }}
            onPreviewImage={(imgUrl) => setPreviewImageUrl(imgUrl)}
          />
        )}
      </main>

      {/* ── Lightbox Image Modal ────────────────────────────── */}
      <CitizenImageLightbox
        imageUrl={previewImageUrl}
        onClose={() => setPreviewImageUrl(null)}
      />
    </div>
  );
};

export default CitizenDashboard;
