import { useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { db } from '../lib/firebase';
import {
  FIELD_LIMITS,
  type LanguageCode,
  type ProjectType,
} from '../types/portal';
import type { TranslationPack } from '../data/translations';

interface PartnershipFormProps {
  lang: LanguageCode;
  t: TranslationPack;
  onInquirySavedLocally?: (entry: {
    institutionName: string;
    country: string;
    oidCode: string;
    projectType: ProjectType;
    contactEmail: string;
    message: string;
    language: LanguageCode;
  }) => void;
}

const PROJECT_TYPES: ProjectType[] = ['KA121', 'KA122', 'KA210', 'KA220', 'eTwinning', 'Other'];

export function PartnershipForm({
  lang,
  t,
  onInquirySavedLocally,
}: PartnershipFormProps) {
  const [institutionName, setInstitutionName] = useState('');
  const [country, setCountry] = useState('');
  const [oidCode, setOidCode] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('KA121');
  const [contactEmail, setContactEmail] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const inst = institutionName.trim();
    const ctry = country.trim();
    const oid = oidCode.trim();
    const email = contactEmail.trim();
    const msg = message.trim();

    if (inst.length < FIELD_LIMITS.inquiry.institutionMin || inst.length > FIELD_LIMITS.inquiry.institutionMax) return false;
    if (ctry.length < FIELD_LIMITS.inquiry.countryMin || ctry.length > FIELD_LIMITS.inquiry.countryMax) return false;
    if (oid.length > FIELD_LIMITS.inquiry.oidMax || !FIELD_LIMITS.inquiry.oidPattern.test(oid)) return false;
    if (
      email.length < FIELD_LIMITS.inquiry.emailMin ||
      email.length > FIELD_LIMITS.inquiry.emailMax ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) return false;
    if (msg.length < FIELD_LIMITS.inquiry.messageMin || msg.length > FIELD_LIMITS.inquiry.messageMax) return false;
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!validate()) {
      setErrorMsg(t.whyUs.validationError);
      return;
    }

    const cleanPayload = {
      institutionName: institutionName.trim().slice(0, FIELD_LIMITS.inquiry.institutionMax),
      country: country.trim().slice(0, FIELD_LIMITS.inquiry.countryMax),
      oidCode: oidCode.trim().toUpperCase().slice(0, FIELD_LIMITS.inquiry.oidMax),
      projectType,
      contactEmail: contactEmail.trim().slice(0, FIELD_LIMITS.inquiry.emailMax),
      message: message.trim().slice(0, FIELD_LIMITS.inquiry.messageMax),
      language: lang,
    };

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'partnerships'), {
        ...cleanPayload,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      if (onInquirySavedLocally) {
        onInquirySavedLocally(cleanPayload);
      }
      setSubmitted(true);
      setInstitutionName('');
      setCountry('');
      setOidCode('');
      setContactEmail('');
      setMessage('');
      setProjectType('KA121');
    } catch (err) {
      console.error('Contact message submission failed:', err);
      setErrorMsg(t.whyUs.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="surface-obsidian rounded-xl p-8 sm:p-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-xl bg-[#003399] border border-sky-400/40 text-[#FFCC00] flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-white mb-2">
          {t.whyUs.successTitle}
        </h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed mb-6">
          {t.whyUs.successBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md cursor-pointer"
        >
          {t.whyUs.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-obsidian rounded-xl overflow-hidden"
    >
      <div className="h-1 w-full bg-[linear-gradient(90deg,#003399_0%,#0066FF_45%,#38BDF8_75%,#FFCC00_100%)]" />

      <div className="p-6 sm:p-8">
        <div className="mb-7">
          <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-2">
            {t.whyUs.formTitle}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t.whyUs.formSubtitle}
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 p-3.5 rounded-md bg-red-950/60 border border-red-500/40 text-sm text-red-200"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="partner-institution"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.institutionName} *
            </label>
            <input
              id="partner-institution"
              type="text"
              required
              maxLength={FIELD_LIMITS.inquiry.institutionMax}
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder={t.whyUs.fields.institutionPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="partner-country"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.country} *
            </label>
            <input
              id="partner-country"
              type="text"
              required
              maxLength={FIELD_LIMITS.inquiry.countryMax}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder={t.whyUs.fields.countryPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="partner-oid"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.oidCode}
            </label>
            <input
              id="partner-oid"
              type="text"
              maxLength={FIELD_LIMITS.inquiry.oidMax}
              value={oidCode}
              onChange={(e) => setOidCode(e.target.value.replace(/[^A-Za-z0-9-]/g, ''))}
              placeholder={t.whyUs.fields.oidPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#03050C] border border-white/15 rounded-md font-mono tracking-wide focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="partner-type"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.projectType} *
            </label>
            <select
              id="partner-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value as ProjectType)}
              className="w-full px-3.5 py-2.5 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            >
              {PROJECT_TYPES.map((pt) => (
                <option key={pt} value={pt}>
                  {pt === 'Other' ? t.whyUs.projectTypeOther : pt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="partner-email"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.contactEmail} *
            </label>
            <input
              id="partner-email"
              type="email"
              required
              maxLength={FIELD_LIMITS.inquiry.emailMax}
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder={t.whyUs.fields.emailPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="partner-message"
              className="block text-xs font-semibold text-slate-300 mb-1.5"
            >
              {t.whyUs.fields.message} *
            </label>
            <textarea
              id="partner-message"
              required
              rows={4}
              maxLength={FIELD_LIMITS.inquiry.messageMax}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.whyUs.fields.messagePlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 resize-y"
            />
          </div>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? t.whyUs.fields.submitting : t.whyUs.fields.submit}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
