import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { teamService } from '../../services/teamService';
import { apiError, type OfferMessage, type SupportOffer } from '../../types/collaboration';
import { primaryButton } from './PortalShell';

const ROLE_META: Record<OfferMessage['senderRole'], { label: string; badge: string }> = {
  industry: { label: 'Industry', badge: 'bg-orange-50 text-[#FF6B00] border-orange-200' },
  faculty: { label: 'Faculty / Research', badge: 'bg-purple-50 text-purple-700 border-purple-200' },
  university: { label: 'University', badge: 'bg-blue-50 text-[#1A3A6B] border-blue-200' },
};

interface OfferChatProps {
  offer: SupportOffer;
  canSend: boolean;
  onSent?: () => void;
}

export const OfferChat: React.FC<OfferChatProps> = ({ offer, canSend, onSent }) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<OfferMessage[]>(offer.messages ?? []);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setMessages(offer.messages ?? []);
  }, [offer.messages]);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [open, messages.length]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setSending(true);
    try {
      const updated = await teamService.postOfferMessage(offer._id, trimmed);
      setMessages(updated);
      setText('');
      onSent?.();
    } catch (err) {
      toast.error(apiError(err, 'Could not send message'));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="mt-3 pt-3 border-t border-emerald-200/80 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-semibold text-slate-600">
          {messages.length === 0
            ? 'No messages yet'
            : `${messages.length} message${messages.length === 1 ? '' : 's'} in discussion`}
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
        >
          <MessageSquare size={15} aria-hidden="true" />
          <span>{canSend ? 'Open Discussion & Reply' : 'View Discussion'} ({messages.length})</span>
        </button>
      </div>

      {open && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Partnership Discussion"
        >
          <div className="bg-white rounded-2xl w-full max-w-3xl h-[85vh] shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-[#1A3A6B] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#FF6B00] shrink-0" aria-hidden="true" />
                  <h3 className="font-bold text-base sm:text-lg truncate">
                    Partnership Discussion — {offer.companyName}
                  </h3>
                </div>
                <p className="text-xs text-white/75 mt-0.5">
                  Direct communication between Industry Partner, Faculty/Research &amp; University
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close discussion"
                className="text-white/75 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-3 bg-slate-50"
            >
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1A3A6B] flex items-center justify-center mb-3">
                    <MessageSquare size={22} />
                  </div>
                  <p className="text-sm font-bold text-slate-800">No messages yet</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md">
                    Start coordinating project milestones, lab access, equipment, or CSR funding disbursement.
                  </p>
                </div>
              ) : (
                messages.map((msg, idx) => {
                  const roleInfo = ROLE_META[msg.senderRole] ?? ROLE_META.university;
                  const isMine =
                    Boolean(user?.email && msg.senderEmail && user.email.toLowerCase() === msg.senderEmail.toLowerCase());
                  return (
                    <div
                      key={msg._id ?? idx}
                      className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-xs border ${
                          isMine
                            ? 'bg-[#1A3A6B] text-white border-[#1A3A6B]'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`text-xs sm:text-sm font-bold ${isMine ? 'text-white' : 'text-slate-900'}`}>
                            {msg.senderName}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                              isMine ? 'bg-white/15 text-white border-white/25' : roleInfo.badge
                            }`}
                          >
                            {roleInfo.label}
                          </span>
                        </div>
                        {msg.senderEmail && (
                          <div className={`text-[11px] mb-1.5 ${isMine ? 'text-white/75' : 'text-slate-500'}`}>
                            {msg.senderEmail}
                          </div>
                        )}
                        <p className={`text-sm leading-relaxed whitespace-pre-wrap ${isMine ? 'text-white' : 'text-slate-700'}`}>
                          {msg.text}
                        </p>
                        <div className={`text-[11px] mt-1.5 text-right ${isMine ? 'text-white/65' : 'text-slate-400'}`}>
                          {new Date(msg.createdAt).toLocaleString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Composer Footer */}
            {canSend && (
              <form
                onSubmit={handleSend}
                className="p-4 sm:p-5 bg-white border-t border-slate-200 flex items-center gap-3 shrink-0"
              >
                <input
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1A3A6B] focus:bg-white transition-colors"
                  value={text}
                  maxLength={2000}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type your reply to Industry / Faculty / University..."
                />
                <button
                  type="submit"
                  className={`${primaryButton} px-5 py-2.5 text-sm`}
                  disabled={sending || !text.trim()}
                >
                  <Send size={15} aria-hidden="true" />
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
