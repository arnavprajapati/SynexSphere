import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ProposalDraft } from '../../types/collaboration';
import { ghostButton, inputClass, labelClass } from './PortalShell';

interface ProposalEditorProps {
  value: ProposalDraft;
  onChange: (next: ProposalDraft) => void;
  readOnly?: boolean;
}

const BUDGET_FIELDS: { key: 'totalBudget' | 'hardwareCost' | 'softwareCost' | 'fieldTestingCost' | 'manpowerCost'; label: string }[] = [
  { key: 'totalBudget', label: 'Total budget (INR) *' },
  { key: 'hardwareCost', label: 'Hardware / materials' },
  { key: 'softwareCost', label: 'Software' },
  { key: 'fieldTestingCost', label: 'Field testing' },
  { key: 'manpowerCost', label: 'Manpower' },
];

export const ProposalEditor: React.FC<ProposalEditorProps> = ({ value, onChange, readOnly = false }) => {
  const set = <K extends keyof ProposalDraft>(key: K, next: ProposalDraft[K]) => onChange({ ...value, [key]: next });
  const milestones = value.mvpPlan.milestones;

  const setMilestone = (index: number, field: 'phase' | 'duration' | 'description', text: string) =>
    set('mvpPlan', {
      ...value.mvpPlan,
      milestones: milestones.map((m, i) => (i === index ? { ...m, [field]: text } : m)),
    });

  return (
    <fieldset disabled={readOnly} className="space-y-5 min-w-0">
      <legend className="sr-only">Solution proposal</legend>

      <div>
        <label className={labelClass} htmlFor="proposal-title">Solution title *</label>
        <input
          id="proposal-title"
          className={inputClass}
          value={value.title}
          maxLength={200}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. Low-cost solar water purification for tribal hamlets"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="proposal-summary">Executive summary *</label>
        <textarea
          id="proposal-summary"
          rows={3}
          className={inputClass}
          value={value.executiveSummary}
          onChange={(e) => set('executiveSummary', e.target.value)}
          placeholder="What the team will build and why it solves the reported problem"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="proposal-methodology">Research methodology *</label>
        <textarea
          id="proposal-methodology"
          rows={4}
          className={inputClass}
          value={value.methodology}
          onChange={(e) => set('methodology', e.target.value)}
          placeholder="Field study, design approach, validation plan"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="proposal-stack">Technology stack (comma separated)</label>
          <input
            id="proposal-stack"
            className={inputClass}
            value={value.mvpPlan.techStack.join(', ')}
            onChange={(e) =>
              set('mvpPlan', {
                ...value.mvpPlan,
                techStack: e.target.value.split(',').map((item) => item.trimStart()),
              })
            }
            placeholder="IoT sensors, LoRa, React"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="proposal-duration">Estimated duration *</label>
          <input
            id="proposal-duration"
            className={inputClass}
            value={value.estimatedDuration}
            onChange={(e) => set('estimatedDuration', e.target.value)}
            placeholder="e.g. 6 months"
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="proposal-prototype">Prototype description</label>
        <textarea
          id="proposal-prototype"
          rows={2}
          className={inputClass}
          value={value.mvpPlan.prototypeDescription}
          onChange={(e) => set('mvpPlan', { ...value.mvpPlan, prototypeDescription: e.target.value })}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className={labelClass}>Milestones</span>
          {!readOnly && milestones.length < 15 && (
            <button
              type="button"
              className={ghostButton}
              onClick={() =>
                set('mvpPlan', {
                  ...value.mvpPlan,
                  milestones: [...milestones, { phase: '', duration: '', description: '' }],
                })
              }
            >
              <Plus size={13} aria-hidden="true" />
              Add milestone
            </button>
          )}
        </div>
        {milestones.length === 0 ? (
          <p className="text-xs text-slate-500">No milestones added yet.</p>
        ) : (
          <ul className="space-y-2">
            {milestones.map((m, index) => (
              <li key={index} className="p-3 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-[1fr_140px_auto] gap-2">
                <input
                  aria-label={`Milestone ${index + 1} phase`}
                  className={inputClass}
                  value={m.phase}
                  onChange={(e) => setMilestone(index, 'phase', e.target.value)}
                  placeholder="Phase"
                />
                <input
                  aria-label={`Milestone ${index + 1} duration`}
                  className={inputClass}
                  value={m.duration}
                  onChange={(e) => setMilestone(index, 'duration', e.target.value)}
                  placeholder="Duration"
                />
                {!readOnly && (
                  <button
                    type="button"
                    aria-label={`Remove milestone ${index + 1}`}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer justify-self-end"
                    onClick={() =>
                      set('mvpPlan', { ...value.mvpPlan, milestones: milestones.filter((_, i) => i !== index) })
                    }
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                )}
                <input
                  aria-label={`Milestone ${index + 1} description`}
                  className={`${inputClass} md:col-span-3`}
                  value={m.description}
                  onChange={(e) => setMilestone(index, 'description', e.target.value)}
                  placeholder="What will be delivered"
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <span className={labelClass}>Itemised budget</span>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {BUDGET_FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-[11px] text-slate-500 mb-1" htmlFor={`budget-${field.key}`}>
                {field.label}
              </label>
              <input
                id={`budget-${field.key}`}
                type="number"
                min={0}
                className={inputClass}
                value={value.budget[field.key] || ''}
                onChange={(e) =>
                  set('budget', { ...value.budget, [field.key]: Math.max(0, Number(e.target.value) || 0) })
                }
              />
            </div>
          ))}
        </div>
        <label className="sr-only" htmlFor="budget-justification">Budget justification</label>
        <textarea
          id="budget-justification"
          rows={2}
          className={`${inputClass} mt-2`}
          value={value.budget.justification}
          onChange={(e) => set('budget', { ...value.budget, justification: e.target.value })}
          placeholder="Budget justification"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="proposal-impact">Expected impact *</label>
        <textarea
          id="proposal-impact"
          rows={3}
          className={inputClass}
          value={value.expectedImpact}
          onChange={(e) => set('expectedImpact', e.target.value)}
          placeholder="Who benefits and how it will be measured"
        />
      </div>
    </fieldset>
  );
};
