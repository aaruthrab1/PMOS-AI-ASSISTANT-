import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { today } from '../../utils/dateUtils.js';

const STEPS = [
  { id: 1, title: 'I noticed symptoms', expect: 'You may feel unsure or worried. That is normal.', say: 'I have been noticing changes in my cycle and energy.', questions: ['How long have I had these symptoms?', 'Could this be hormonal?'] },
  { id: 2, title: 'I spoke to someone I trust', expect: 'Sharing helps. You do not have to go alone.', say: 'I wanted to tell you what I have been experiencing.', questions: ['Have you heard of PMOS?', 'Would you come with me to a doctor?'] },
  { id: 3, title: 'I visited a general doctor', expect: 'Bring your symptom notes and cycle log.', say: 'My periods are irregular and I have fatigue and skin changes.', questions: ['Should I see a gynaecologist?', 'What tests do you recommend?'] },
  { id: 4, title: 'I got blood tests done', expect: 'Fasting may be required for some tests.', say: 'I am here for my test results.', questions: ['What do my hormone levels mean?', 'Is my insulin normal?'], tests: ['AMH', 'LH', 'FSH', 'Insulin', 'TSH'] },
  { id: 5, title: 'I got an ultrasound done', expect: 'A pelvic ultrasound checks ovary structure.', say: 'Can you explain what the scan shows?', questions: ['Do my ovaries look typical for PMOS?', 'What does this mean for me?'] },
  { id: 6, title: 'I received an assessment', expect: 'Ask questions until you understand.', say: 'Can you explain my results in simple terms?', questions: ['What condition do I show patterns of?', 'What are my next steps?'] },
  { id: 7, title: 'I started a plan', expect: 'Treatment is personal. Track what helps.', say: 'What should I expect from this plan?', questions: ['When should I follow up?', 'What lifestyle changes help most?'] },
];

export default function JourneyTracker() {
  const { journeySteps, setJourneySteps } = useGlobal();
  const [open, setOpen] = useState(null);

  const getStep = (id) => journeySteps.find(s => s.stepId === id) || { stepId: id, done: false, date: '', notes: '', tests: [] };

  const update = (id, patch) => {
    setJourneySteps(prev => {
      const existing = prev.find(s => s.stepId === id);
      if (existing) return prev.map(s => s.stepId === id ? { ...s, ...patch } : s);
      return [...prev, { stepId: id, done: false, date: '', notes: '', tests: [], ...patch }];
    });
  };

  const currentIdx = STEPS.findIndex(s => !getStep(s.id).done);

  return (
    <div className="card">
      <h3>Your Diagnosis Journey</h3>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>You&apos;re advocating for your health. That takes courage.</p>
      <div style={{ position: 'relative', paddingLeft: 40, marginTop: 16 }}>
        <div className="timeline-line" />
        {STEPS.map((step, idx) => {
          const data = getStep(step.id);
          const isDone = data.done;
          const isActive = idx === currentIdx;
          const isOpen = open === step.id;
          return (
            <div key={step.id} className={`mb-6 relative ${isDone ? 'timeline-step-done' : isActive ? 'timeline-step-active' : ''}`}>
              <div className="step-circle" style={{ position: 'absolute', left: -40, width: 40, height: 40, borderRadius: '50%', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isDone ? 'var(--brand-rose)' : 'var(--bg-base)', ...(isActive ? { boxShadow: '0 0 0 4px rgba(212, 99, 127, 0.25)' } : {}) }}>
                {isDone ? <Check size={18} color="white" /> : <span style={{ fontSize: '14px', color: 'var(--text-tertiary)' }}>{step.id}</span>}
              </div>
              <button onClick={() => setOpen(isOpen ? null : step.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '500', color: isDone ? 'var(--rose-500)' : 'var(--text-primary)' }}>{step.title}</span>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {isOpen && (
                <div className="mt-3 space-y-3 animate-fade-in">
                  <div><strong style={{ fontSize: '13px' }}>What to expect</strong><p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>{step.expect}</p></div>
                  <div><strong style={{ fontSize: '13px' }}>What to say</strong><p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0', fontStyle: 'italic' }}>&quot;{step.say}&quot;</p></div>
                  <div><strong style={{ fontSize: '13px' }}>Questions to ask</strong><ul style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0', paddingLeft: 16 }}>{step.questions.map(q => <li key={q}>{q}</li>)}</ul></div>
                  {step.tests && (
                    <div className="flex flex-wrap" style={{ alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                      {step.tests.map(t => {
                        const checked = (data.tests || []).includes(t);
                        return (
                          <button key={t} onClick={() => update(step.id, { tests: checked ? (data.tests || []).filter(x => x !== t) : [...(data.tests || []), t] })}
                            className="tag mr-1 mb-1" style={{ background: checked ? 'var(--lavender-100)' : 'var(--bg-surface)', border: `1px solid ${checked ? 'var(--lavender-500)' : 'var(--border)'}`, color: checked ? 'var(--lavender-500)' : 'inherit', cursor: 'pointer' }}>{t}</button>
                        );
                      })}
                    </div>
                  )}
                  <input type="date" className="input-field" value={data.date || ''} onChange={e => update(step.id, { date: e.target.value })} />
                  <textarea className="input-field" rows={2} placeholder="Personal notes..." value={data.notes || ''} onChange={e => update(step.id, { notes: e.target.value })} />
                  <button className="btn-primary w-full" onClick={() => update(step.id, { done: !isDone, date: data.date || today() })}>
                    {isDone ? 'Mark incomplete' : 'Mark as done ✓'}</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
