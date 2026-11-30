import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, CheckCircle2, FileText, Filter, FolderOpen, GraduationCap, Handshake, IndianRupee, Mail, MapPin, Phone, RefreshCw, Search, Send, UserRound, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { industryService } from '../../services/industryService';
import {
  OFFER_STATUS_META,
  STAGES,
  SUPPORT_TYPES,
  apiError,
  formatINR,
  supportLabel,
  type IndustryProject,
  type SupportOffer,
} from '../../types/collaboration';
import { JHARKHAND_DISTRICTS } from '../../data/jharkhandData';
import {
  Badge,
  Card,
  EmptyState,
  MetricCard,
  PortalShell,
  accentButton,
  ghostButton,
  inputClass,
} from '../../components/portal/PortalShell';
import { OfferSummary } from '../../components/portal/TeamWorkspace';
import { OfferChat } from '../../components/portal/OfferChat';
import { OfferSupportModal } from './components/OfferSupportModal';
import { IndustryProfileModal } from './components/IndustryProfileModal';
import CustomSelect from '../../components/common/CustomSelect';

type Tab = 'projects' | 'offers';

const IndustryDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [tab, setTab] = useState<Tab>('projects');
  const [projects, setProjects] = useState<IndustryProject[]>([]);
  const [offers, setOffers] = useState<SupportOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('ALL');
  const [category, setCategory] = useState('ALL');
  const [supportType, setSupportType] = useState('ALL');
  const [detailTarget, setDetailTarget] = useState<IndustryProject | null>(null);
  const [offerTarget, setOfferTarget] = useState<IndustryProject | null>(null);
  const [showProfile, setShowProfile] = useState(!user?.institutionName);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/signup');
  }, [logout, navigate]);

  const load = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      try {
        const [projectData, offerData] = await Promise.all([industryService.getProjects(), industryService.getMyOffers()]);
        setProjects(projectData);
        setOffers(offerData);
      } catch (err) {
        if ((err as { response?: { status?: number } })?.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          handleLogout();
        } else {
          toast.error(apiError(err, 'Unable to load projects'));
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

  const categories = useMemo(() => [...new Set(projects.map((p) => p.challenge.category))].sort(), [projects]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (district !== 'ALL' && p.challenge.district !== district) return false;
      if (category !== 'ALL' && p.challenge.category !== category) return false;
      if (supportType !== 'ALL' && !p.team?.supportNeeds?.types?.includes(supportType as never)) return false;
      if (!query) return true;
      return `${p.title} ${p.summary} ${p.universityName} ${p.challenge.title} ${p.challenge.referenceId}`
        .toLowerCase()
        .includes(query);
    });
  }, [projects, search, district, category, supportType]);

  const metrics = useMemo(() => {
    const accepted = offers.filter((o) => o.status === 'accepted');
    return {
      projects: projects.length,
      sent: offers.filter((o) => o.status !== 'withdrawn').length,
      accepted: accepted.length,
      committed: accepted.reduce((sum, o) => sum + (o.fundingAmount || 0), 0),
    };
  }, [projects, offers]);

  const withdraw = async (offer: SupportOffer) => {
    if (!window.confirm('Withdraw this offer?')) return;
    try {
      toast.success((await industryService.withdrawOffer(offer._id)).message);
      load(true);
    } catch (err) {
      toast.error(apiError(err, 'Could not withdraw the offer'));
    }
  };

  const startOffer = (project: IndustryProject) => {
    if (!user?.institutionName) {
      toast('Add your company name first');
      setShowProfile(true);
      return;
    }
    setOfferTarget(project);
  };

  return (
    <PortalShell
      stripTitle="JHARKHAND INDUSTRY & CSR COLLABORATION PORTAL"
      stripSubtitle="Corporate and Startup Partner Workspace"
      portalLabel="Industry & Startup Portal"
      tabs={[
        { id: 'projects', label: `Awarded Projects (${projects.length})` },
        { id: 'offers', label: `My Offers (${offers.length})` },
      ]}
      activeTab={tab}
      onTabChange={(id) => setTab(id as Tab)}
      userLabel={user?.institutionName || user?.name || 'Industry Partner'}
      userCaption="Industry Partner"
      onProfile={() => setShowProfile(true)}
      onRefresh={() => load(true)}
      refreshing={refreshing}
      onLogout={handleLogout}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <MetricCard label="Projects Open" value={metrics.projects} hint="Available for CSR support" tone="navy" icon={<FolderOpen size={18} aria-hidden="true" />} />
        <MetricCard label="Offers Sent" value={metrics.sent} hint="Awaiting university reply" tone="orange" icon={<Send size={18} aria-hidden="true" />} />
        <MetricCard label="Offers Accepted" value={metrics.accepted} hint="Active partnerships" tone="emerald" icon={<CheckCircle2 size={18} aria-hidden="true" />} />
        <MetricCard label="Funding Committed" value={formatINR(metrics.committed)} hint="Total CSR allocation" tone="amber" icon={<IndianRupee size={18} aria-hidden="true" />} />
      </div>

      <div className="bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-2xl px-4 py-3 text-xs text-slate-700 leading-relaxed">
        <strong className="text-[#1A3A6B]">Participation is optional.</strong> These projects were selected by the Government and
        proceed with or without a partner. You may offer funding, technology, mentorship, prototyping, co-development or
        deployment support, and the university decides whether to accept.
      </div>

      {loading ? (
        <Card className="p-12 text-center space-y-3">
          <RefreshCw size={26} className="animate-spin text-[#1A3A6B] mx-auto" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-700">Loading awarded projects...</p>
        </Card>
      ) : tab === 'projects' ? (
        <div className="space-y-4">
          <Card className="p-4 flex flex-col lg:flex-row gap-3 lg:items-center">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <label className="sr-only" htmlFor="project-search">Search projects</label>
              <input
                id="project-search"
                className={`${inputClass} pl-9`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project, university or challenge ID"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CustomSelect
                variant="pill"
                prefix={<Filter size={13} className="text-slate-500" aria-hidden="true" />}
                value={district}
                onChange={setDistrict}
                options={[
                  { value: 'ALL', label: 'All districts' },
                  ...JHARKHAND_DISTRICTS.map((d) => ({ value: d, label: d })),
                ]}
              />
              <CustomSelect
                variant="pill"
                value={category}
                onChange={setCategory}
                options={[
                  { value: 'ALL', label: 'All categories' },
                  ...categories.map((c) => ({ value: c, label: c })),
                ]}
              />
              <CustomSelect
                variant="pill"
                value={supportType}
                onChange={setSupportType}
                options={[
                  { value: 'ALL', label: 'Any support need' },
                  ...SUPPORT_TYPES.map((s) => ({ value: s.value, label: s.label })),
                ]}
              />
            </div>
          </Card>

          {filtered.length === 0 ? (
            <EmptyState icon={<FolderOpen size={40} aria-hidden="true" />} title="No awarded projects match">
              Projects appear here after the Government selects a university proposal for a challenge.
            </EmptyState>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filtered.map((project) => (
                <Card
                  key={project.proposalId}
                  className="p-5 flex flex-col gap-3 hover:border-[#1A3A6B]/40 hover:shadow-md transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                      {project.challenge.referenceId}
                    </span>
                    <Badge className="bg-purple-50 text-purple-700 border-purple-200">
                      Stage: {STAGES.find((s) => s.value === project.team?.stage)?.label ?? 'Awarded'}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug line-clamp-1">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500 mt-1.5">
                      <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md text-xs">
                        {project.challenge.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-red-500" aria-hidden="true" />
                        {project.challenge.district}
                      </span>
                      <span className="font-semibold text-slate-700">{formatINR(project.totalBudget)}</span>
                      <span>{project.estimatedDuration}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-emerald-900 inline-flex items-center gap-1.5">
                      <Building2 size={14} className="text-emerald-700" aria-hidden="true" />
                      {project.universityName}
                    </span>
                    {project.team?.supportNeeds?.types?.length ? (
                      <span className="text-xs font-semibold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-md">
                        Needs: {project.team.supportNeeds.types.map(supportLabel).join(', ')}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      className={ghostButton}
                      onClick={() => setDetailTarget(project)}
                    >
                      <FileText size={13} aria-hidden="true" />
                      View Details
                    </button>

                    {project.myOfferStatus === 'offered' || project.myOfferStatus === 'accepted' ? (
                      <Badge className={OFFER_STATUS_META[project.myOfferStatus].className}>
                        Your offer: {OFFER_STATUS_META[project.myOfferStatus].label}
                      </Badge>
                    ) : (
                      <button type="button" className={accentButton} onClick={() => startOffer(project)}>
                        <Handshake size={14} aria-hidden="true" />
                        Offer Support
                      </button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      ) : offers.length === 0 ? (
        <EmptyState icon={<Handshake size={40} aria-hidden="true" />} title="No offers sent yet">
          Browse awarded projects and offer the kind of support your organisation can provide.
        </EmptyState>
      ) : (
        <div className="space-y-3">
          {offers.map((offer) => (
            <Card key={offer._id} className="p-5 sm:p-6 space-y-3">
              <p className="text-sm text-slate-500">
                {typeof offer.challengeId === 'object' ? `${offer.challengeId.referenceId} · ` : ''}
                <span className="font-bold text-slate-900">
                  {typeof offer.proposalId === 'object' ? offer.proposalId.title : 'Project'}
                </span>
                {typeof offer.proposalId === 'object' && offer.proposalId.universityName
                  ? ` (${offer.proposalId.universityName})`
                  : ''}
              </p>
              <OfferSummary offer={offer} showContact />
              {offer.universityResponse && (
                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <span className="font-bold">University reply:</span> {offer.universityResponse}
                </p>
              )}
              {offer.status === 'accepted' && (
                <OfferChat offer={offer} canSend onSent={() => load(true)} />
              )}
              {offer.status === 'offered' && (
                <div className="flex justify-end">
                  <button type="button" className={ghostButton} onClick={() => withdraw(offer)}>
                    Withdraw offer
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {detailTarget && (() => {
        const mentors = (detailTarget.team?.members ?? []).filter(
          (m) => m.role === 'faculty_mentor' || m.role === 'faculty'
        );
        const students = (detailTarget.team?.members ?? []).filter((m) => m.role === 'student');
        return (
          <div
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-white flex flex-col h-screen w-screen overflow-hidden"
          >
            <div className="bg-[#1A3A6B] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase bg-white/20 px-2 py-0.5 rounded">
                  {detailTarget.challenge.referenceId}
                </span>
                <h3 className="font-bold text-base mt-1 truncate">{detailTarget.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailTarget(null)}
                aria-label="Close modal"
                className="text-white/70 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              <div className="max-w-5xl mx-auto space-y-5 pb-8 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="bg-purple-50 text-purple-700 border-purple-200">
                    Stage: {STAGES.find((s) => s.value === detailTarget.team?.stage)?.label ?? 'Awarded'}
                  </Badge>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-red-500" />
                      {detailTarget.challenge.district}
                    </span>
                    <span className="font-bold text-slate-800">
                      Govt. Budget: {formatINR(detailTarget.totalBudget)}
                    </span>
                    <span>Duration: {detailTarget.estimatedDuration}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <span className="font-bold text-slate-800 block">Challenge: {detailTarget.challenge.title}</span>
                  <p className="text-slate-600 leading-relaxed">{detailTarget.summary}</p>
                </div>

                {detailTarget.expectedImpact && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1">
                    <span className="font-bold text-slate-800 block">Expected Impact</span>
                    <p className="text-slate-600 leading-relaxed">{detailTarget.expectedImpact}</p>
                  </div>
                )}

                {detailTarget.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {detailTarget.techStack.map((tech) => (
                      <span key={tech} className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {detailTarget.team?.supportNeeds?.types?.length ? (
                  <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
                    <span className="font-bold text-amber-900 block">Approved Support Request</span>
                    <div className="flex flex-wrap gap-1.5">
                      {detailTarget.team.supportNeeds.types.map((type) => (
                        <Badge key={type} className="bg-white text-amber-800 border-amber-300">
                          {supportLabel(type)}
                        </Badge>
                      ))}
                    </div>
                    {detailTarget.team.supportNeeds.note && (
                      <p className="text-xs text-amber-900 leading-relaxed">{detailTarget.team.supportNeeds.note}</p>
                    )}
                  </div>
                ) : null}

                {/* Full Team, Faculty & Contact Details */}
                <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                    <span className="font-bold text-slate-900 inline-flex items-center gap-1.5 text-sm">
                      <Building2 size={15} className="text-[#1A3A6B]" />
                      {detailTarget.universityName}
                    </span>
                    <div className="flex flex-wrap gap-4 text-slate-600">
                      {(detailTarget.universityContact?.email || detailTarget.leadResearcher?.email) && (
                        <span className="inline-flex items-center gap-1">
                          <Mail size={13} className="text-[#1A3A6B]" />
                          {detailTarget.universityContact?.email || detailTarget.leadResearcher?.email}
                        </span>
                      )}
                      {(detailTarget.universityContact?.phone || detailTarget.leadResearcher?.phone) && (
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Phone size={13} className="text-emerald-600" />
                          {detailTarget.universityContact?.phone || detailTarget.leadResearcher?.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {mentors.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Faculty / Mentor
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mentors.map((m) => (
                          <div key={m.email} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200/80">
                            <UserRound size={14} className="text-[#FF6B00] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <div className="font-bold text-slate-800">{m.name}</div>
                              <div className="text-slate-500">{m.email}</div>
                              {m.discipline && <div className="text-[11px] text-slate-400">{m.discipline}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {students.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Students ({students.length})
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {students.map((s) => (
                          <div key={s.email} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200/80">
                            <GraduationCap size={14} className="text-[#1A3A6B] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <div className="font-bold text-slate-800">{s.name}</div>
                              <div className="text-slate-500">{s.email}</div>
                              {s.discipline && <div className="text-[11px] text-slate-400">{s.discipline}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                  <button type="button" className={ghostButton} onClick={() => setDetailTarget(null)}>
                    Close
                  </button>
                  {detailTarget.myOfferStatus === 'offered' || detailTarget.myOfferStatus === 'accepted' ? (
                    <Badge className={OFFER_STATUS_META[detailTarget.myOfferStatus].className}>
                      Your offer: {OFFER_STATUS_META[detailTarget.myOfferStatus].label}
                    </Badge>
                  ) : (
                    <button
                      type="button"
                      className={accentButton}
                      onClick={() => {
                        const target = detailTarget;
                        setDetailTarget(null);
                        startOffer(target);
                      }}
                    >
                      <Handshake size={14} aria-hidden="true" />
                      Offer Support
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {offerTarget && (
        <OfferSupportModal
          project={offerTarget}
          onClose={() => setOfferTarget(null)}
          onSent={() => {
            setOfferTarget(null);
            load(true);
          }}
        />
      )}

      {showProfile && (
        <IndustryProfileModal canDismiss={Boolean(user?.institutionName)} onClose={() => setShowProfile(false)} />
      )}
    </PortalShell>
  );
};

export default IndustryDashboard;
