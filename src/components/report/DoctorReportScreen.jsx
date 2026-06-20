import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Download, ChevronLeft, Shield, Calendar, Activity,
  Droplets, AlertCircle, Stethoscope, ClipboardList,
} from 'lucide-react';
import { buildReportData } from '../../utils/reportBuilder.js';
import { getTranslatedRiskConfig, translateSymptom } from '../../i18n/helpers.js';
import { generateDoctorReport } from '../../utils/pdfGenerator.js';
import { formatDate } from '../../utils/dateUtils.js';
import { Disclaimer } from '../shared/Disclaimer.jsx';

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

function ReportSection({ icon: Icon, title, subtitle, children, index = 0 }) {
  return (
    <motion.section
      className="dr-section"
      custom={index}
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      <div className="dr-section-head">
        <div className="dr-section-icon">
          <Icon size={18} strokeWidth={2} />
        </div>
        <div>
          <h3 className="dr-section-title">{title}</h3>
          {subtitle && <p className="dr-section-sub">{subtitle}</p>}
        </div>
      </div>
      <div className="dr-section-body">{children}</div>
    </motion.section>
  );
}

function RiskBadge({ level }) {
  return <span className={`dr-risk-badge dr-risk-badge--${level}`}>{level}</span>;
}

export default function DoctorReportScreen({
  quizResult,
  flaggedSymptoms,
  healthStory,
  periodLogs,
  sleepLogs,
  weightLogs,
  moodLogs,
  metabolicLogs,
  androgenLogs,
  userName,
  onBack,
}) {
  const { t } = useTranslation();
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState('');

  const riskConfig = getTranslatedRiskConfig(t, quizResult?.riskLevel);

  const report = useMemo(() => buildReportData({
    quizResult,
    flaggedSymptoms,
    riskConfig,
    periodLogs,
    sleepLogs,
    weightLogs,
    moodLogs,
    metabolicLogs,
    androgenLogs,
    userName,
    healthStory,
    t,
  }), [quizResult, flaggedSymptoms, riskConfig, periodLogs, sleepLogs, weightLogs, moodLogs, metabolicLogs, androgenLogs, userName, healthStory, t]);

  const handleExportPdf = async () => {
    setPdfLoading(true);
    setPdfError('');
    try {
      await generateDoctorReport({
        healthStory,
        quizResult,
        periodLogs,
        userName,
        reportData: report,
      });
    } catch (e) {
      setPdfError(e.message || t('report.exportError'));
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <div className="doctor-report">
      {/* Letterhead */}
      <motion.header
        className="dr-letterhead"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button type="button" className="dr-back-btn" onClick={onBack} aria-label={t('common.back')}>
          <ChevronLeft size={20} />
        </button>
        <div className="dr-letterhead-brand">
          <div className="dr-letterhead-logo">
            <Stethoscope size={22} strokeWidth={2} />
          </div>
          <div>
            <p className="dr-letterhead-app">{t('report.letterhead.app')}</p>
            <h1 className="dr-letterhead-title">{t('report.letterhead.title')}</h1>
          </div>
        </div>
        <div className="dr-letterhead-meta">
          <span className="dr-meta-chip">{report.meta.reportId}</span>
          <span className="dr-meta-date">{report.meta.reportDate}</span>
        </div>
      </motion.header>

      <div className="dr-paper">
        {/* Patient strip */}
        <motion.div
          className="dr-patient-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <div className="dr-patient-field">
            <span className="dr-field-label">{t('report.patient')}</span>
            <span className="dr-field-value">{report.meta.patientName}</span>
          </div>
          <div className="dr-patient-divider" />
          <div className="dr-patient-field">
            <span className="dr-field-label">{t('report.prepared')}</span>
            <span className="dr-field-value">{report.meta.reportDate}</span>
          </div>
          <div className="dr-patient-divider" />
          <div className="dr-patient-field">
            <span className="dr-field-label">{t('report.purpose')}</span>
            <span className="dr-field-value">{t('report.purposeValue')}</span>
          </div>
        </motion.div>

        {/* Risk hero */}
        <motion.div
          className={`dr-risk-hero dr-risk-hero--${report.risk.level}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="dr-risk-hero-top">
            <div>
              <p className="dr-risk-hero-label">{t('report.riskAssessment')}</p>
              <div className="dr-risk-hero-score-row">
                <span className="dr-risk-hero-emoji">{report.risk.emoji}</span>
                <div>
                  <h2 className="dr-risk-hero-level">{report.risk.label} {t('report.pattern')}</h2>
                  <p className="dr-risk-hero-assessed">{t('report.assessedOn', { date: report.risk.assessedDate })}</p>
                </div>
              </div>
            </div>
            <div className="dr-risk-score-block">
              <span className="dr-risk-score-num">{report.risk.score}</span>
              <span className="dr-risk-score-label">{t('report.scoreLabel')}</span>
              <RiskBadge level={report.risk.level} />
            </div>
          </div>
          <p className="dr-risk-summary">{report.risk.summary}</p>
          {report.risk.symptoms.length > 0 && (
            <div className="dr-symptom-chips">
              {report.risk.symptoms.map(s => (
                <span key={s} className="dr-symptom-chip">{translateSymptom(t, s)}</span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Timeline */}
        <ReportSection icon={Calendar} title={t('report.sections.timeline')} subtitle={t('report.sections.timelineSub')} index={1}>
          {report.timeline.length === 0 ? (
            <p className="dr-empty-note">{t('report.timeline.empty')}</p>
          ) : (
            <div className="dr-timeline">
              {report.timeline.map((ev, i) => (
                <motion.div
                  key={`${ev.date}-${ev.type}-${i}`}
                  className="dr-timeline-item"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                >
                  <div className="dr-timeline-track">
                    <span className="dr-timeline-dot" />
                    {i < report.timeline.length - 1 && <span className="dr-timeline-line" />}
                  </div>
                  <div className="dr-timeline-content">
                    <div className="dr-timeline-head">
                      <span className="dr-timeline-icon">{ev.icon}</span>
                      <span className="dr-timeline-title">{ev.title}</span>
                      <span className="dr-timeline-date">{formatDate(ev.date)}</span>
                    </div>
                    <p className="dr-timeline-detail">{ev.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </ReportSection>

        {/* Symptom summary */}
        <ReportSection icon={AlertCircle} title={t('report.sections.symptoms')} subtitle={t('report.sections.symptomsSub')} index={2}>
          {report.risk.symptoms.length === 0 ? (
            <p className="dr-empty-note">{t('report.symptoms.none')}</p>
          ) : (
            <div className="dr-symptom-grid">
              {report.risk.symptoms.map((s, i) => (
                <motion.div
                  key={s}
                  className="dr-symptom-card"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                >
                  <span className="dr-symptom-card-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="dr-symptom-card-name">{translateSymptom(t, s)}</span>
                  <span className="dr-symptom-card-tag">{t('report.symptoms.flagged')}</span>
                </motion.div>
              ))}
            </div>
          )}
        </ReportSection>

        {/* Cycle summary */}
        <ReportSection icon={Droplets} title={t('report.sections.cycle')} subtitle={t('report.sections.cycleSub')} index={3}>
          {!report.cycle.hasData ? (
            <p className="dr-empty-note">{report.cycle.summary}</p>
          ) : (
            <>
              <div className="dr-cycle-stats">
                {report.cycle.avgLength && (
                  <div className="dr-stat-card">
                    <span className="dr-stat-value">{report.cycle.avgLength}<small>d</small></span>
                    <span className="dr-stat-label">{t('report.cycle.avgLength')}</span>
                  </div>
                )}
                {report.cycle.daysSince != null && (
                  <div className="dr-stat-card">
                    <span className="dr-stat-value">{report.cycle.daysSince}<small>d</small></span>
                    <span className="dr-stat-label">{t('report.cycle.sinceLast')}</span>
                  </div>
                )}
                {report.cycle.nextPredicted && (
                  <div className="dr-stat-card">
                    <span className="dr-stat-value dr-stat-value--sm">{formatDate(report.cycle.nextPredicted)}</span>
                    <span className="dr-stat-label">{t('report.cycle.nextExpected')}</span>
                  </div>
                )}
              </div>
              <p className={`dr-cycle-note ${report.cycle.irregular ? 'dr-cycle-note--warn' : ''}`}>
                {report.cycle.summary}
              </p>
              {report.cycle.entries.length > 0 && (
                <div className="dr-table-wrap">
                  <table className="dr-table">
                    <thead>
                      <tr>
                        <th>{t('report.cycle.colStart')}</th>
                        <th>{t('report.cycle.colEnd')}</th>
                        <th>{t('report.cycle.colFlow')}</th>
                        <th>{t('report.cycle.colPain')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.cycle.entries.map((row, i) => (
                        <tr key={i}>
                          <td>{formatDate(row.start)}</td>
                          <td>{row.end ? formatDate(row.end) : '—'}</td>
                          <td><span className="dr-table-pill">{row.flow || '—'}</span></td>
                          <td>{row.pain != null ? `${row.pain}/5` : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </ReportSection>

        {/* Vitals row */}
        {(report.vitals.sleepAvg || report.vitals.energyAvg) && (
          <ReportSection icon={Activity} title={t('report.sections.vitals')} subtitle={t('report.sections.vitalsSub')} index={4}>
            <div className="dr-vitals-row">
              {report.vitals.sleepAvg && (
                <div className="dr-vital-card">
                  <span className="dr-vital-emoji">😴</span>
                  <span className="dr-vital-value">{report.vitals.sleepAvg}h</span>
                  <span className="dr-vital-label">{t('report.vitals.avgSleep')}</span>
                </div>
              )}
              {report.vitals.energyAvg && (
                <div className="dr-vital-card">
                  <span className="dr-vital-emoji">⚡</span>
                  <span className="dr-vital-value">{report.vitals.energyAvg}/5</span>
                  <span className="dr-vital-label">{t('report.vitals.avgEnergy')}</span>
                </div>
              )}
            </div>
            {report.vitals.weightTrend && (
              <p className="dr-vitals-note">{report.vitals.weightTrend}</p>
            )}
          </ReportSection>
        )}

        {/* AI Clinical narrative */}
        {report.narrative.length > 0 && (
          <ReportSection icon={ClipboardList} title={t('report.sections.narrative')} subtitle={t('report.sections.narrativeSub')} index={5}>
            <div className="dr-narrative">
              {report.narrative.map((block, i) => (
                <motion.div
                  key={i}
                  className="dr-narrative-block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                >
                  {block.title && <h4 className="dr-narrative-title">{block.title}</h4>}
                  {block.body && <p className="dr-narrative-body">{block.body}</p>}
                </motion.div>
              ))}
            </div>
            <span className="dr-ai-badge">{t('report.aiGenerated')}</span>
          </ReportSection>
        )}

        {/* Recommended tests */}
        <ReportSection icon={Shield} title={t('report.sections.tests')} subtitle={t('report.sections.testsSub')} index={6}>
          <div className="dr-tests-list">
            {report.recommendedTests.map((test, i) => (
              <motion.div
                key={test.name}
                className="dr-test-row"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.04 }}
              >
                <span className="dr-test-name">{test.name}</span>
                <span className="dr-test-detail">{test.detail}</span>
              </motion.div>
            ))}
          </div>
        </ReportSection>

        <motion.div className="dr-disclaimer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <Disclaimer />
          <p className="dr-footer-note">{t('report.footerNote')}</p>
        </motion.div>
      </div>

      {/* Sticky export bar */}
      <motion.div
        className="dr-export-bar"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 280, damping: 28 }}
      >
        <button
          type="button"
          id="download-pdf-btn"
          className="dr-export-btn"
          onClick={handleExportPdf}
          disabled={pdfLoading}
        >
          <Download size={20} />
          {pdfLoading ? t('report.exporting') : t('report.exportPdf')}
        </button>
        {pdfError && <p className="dr-export-error">{pdfError}</p>}
      </motion.div>
    </div>
  );
}
