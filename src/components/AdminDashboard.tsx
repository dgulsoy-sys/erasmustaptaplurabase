import { useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  Check,
  FolderPlus,
  Inbox,
  KeyRound,
  LogOut,
  Megaphone,
  Music,
  Pencil,
  Pin,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  db,
  handleFirestoreError,
  isValidImageUrl,
  OperationType,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../lib/firebase';
import {
  ALLOWED_ADMIN_EMAIL,
  FIELD_LIMITS,
  type AnnouncementCategory,
  type AnnouncementRecord,
  type InquiryStatus,
  type PartnershipInquiryRecord,
  type ProjectCategory,
  type ProjectRecord,
} from '../types/portal';
import {
  DEMO_PREVIEW_INQUIRIES,
  type MediaItem,
  type SocialChannel,
} from '../data/seedData';
import { ErasmusWordmark, EuFlag } from './FlagsAndEmblems';

interface AdminDashboardProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  isLiveAdmin: boolean;
  projects: ProjectRecord[];
  announcements: AnnouncementRecord[];
  localInquiries: PartnershipInquiryRecord[];
  mediaItems: MediaItem[];
  socialChannels: SocialChannel[];
  onRefreshPublicData: () => Promise<void>;
  onLocalProjectsChange: (next: ProjectRecord[]) => void;
  onLocalAnnouncementsChange: (next: AnnouncementRecord[]) => void;
  onLocalInquiriesChange: (next: PartnershipInquiryRecord[]) => void;
  onMediaItemsChange: (next: MediaItem[]) => void;
  onSocialChannelsChange: (next: SocialChannel[]) => void;
}

const DEMO_PASSWORD = 'igmo2026';

type AdminTab = 'projects' | 'media' | 'announcements' | 'inquiries';

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'Yeni',
  reviewed: 'İncelendi',
  accepted: 'Olumlu',
  archived: 'Arşiv',
};

const STATUS_COLORS: Record<InquiryStatus, string> = {
  new: 'text-sky-300 font-semibold',
  reviewed: 'text-amber-300 font-semibold',
  accepted: 'text-emerald-300 font-semibold',
  archived: 'text-slate-400 font-medium',
};

function formatDateValue(val: unknown, fallbackIso?: string): string {
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  if (fallbackIso) {
    return new Date(fallbackIso).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  return '—';
}

export function AdminDashboard({
  open,
  onClose,
  user,
  isLiveAdmin,
  projects,
  announcements,
  localInquiries,
  mediaItems,
  socialChannels,
  onRefreshPublicData,
  onLocalProjectsChange,
  onLocalAnnouncementsChange,
  onLocalInquiriesChange,
  onMediaItemsChange,
  onSocialChannelsChange,
}: AdminDashboardProps) {
  const [demoUnlocked, setDemoUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('projects');
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [liveInquiries, setLiveInquiries] = useState<PartnershipInquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projSummary, setProjSummary] = useState('');
  const [projSummaryEn, setProjSummaryEn] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('mobility');
  const [projCode, setProjCode] = useState('KA121-SCH');
  const [projYear, setProjYear] = useState('2025–2026');
  const [projImageUrl, setProjImageUrl] = useState('');

  // Announcement form state
  const [annTitle, setAnnTitle] = useState('');
  const [annTitleEn, setAnnTitleEn] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annBodyEn, setAnnBodyEn] = useState('');
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>('exam');
  const [annPublishDate, setAnnPublishDate] = useState('2026-03-15');
  const [annDeadline, setAnnDeadline] = useState('');
  const [annPinned, setAnnPinned] = useState(false);

  const isAuthenticated = isLiveAdmin || demoUnlocked;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isLiveAdmin) return;
    let active = true;
    const loadInquiries = async () => {
      setLoadingInquiries(true);
      try {
        const q = query(
          collection(db, 'partnerships'),
          orderBy('createdAt', 'desc'),
          limit(100),
        );
        const snap = await getDocs(q);
        if (!active) return;
        const rows: PartnershipInquiryRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            institutionName: String(data.institutionName ?? ''),
            country: String(data.country ?? ''),
            oidCode: String(data.oidCode ?? ''),
            projectType: data.projectType ?? 'KA121',
            contactEmail: String(data.contactEmail ?? ''),
            message: String(data.message ?? ''),
            language: data.language ?? 'en',
            status: data.status ?? 'new',
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          };
        });
        setLiveInquiries(rows);
      } catch (err) {
        if (active) {
          console.error('Failed to load messages:', err);
          setNotice({ kind: 'error', text: 'Mesajlar yüklenemedi. Yetki veya bağlantıyı kontrol edin.' });
        }
      } finally {
        if (active) setLoadingInquiries(false);
      }
    };
    loadInquiries();
    return () => {
      active = false;
    };
  }, [open, isLiveAdmin]);

  if (!open) return null;

  const flash = (kind: 'success' | 'error', text: string) => {
    setNotice({ kind, text });
    window.setTimeout(() => {
      setNotice((curr) => (curr?.text === text ? null : curr));
    }, 4000);
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.trim() === DEMO_PASSWORD) {
      setDemoUnlocked(true);
      setPasswordInput('');
    } else {
      setAuthError('Hatalı şifre. Varsayılan demo şifre: igmo2026');
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      const cred = await signInAdminWithGoogle();
      if (cred.user.email !== ALLOWED_ADMIN_EMAIL) {
        setAuthError(
          `Giriş yapılan hesap (${cred.user.email ?? 'bilinmiyor'}) canlı veritabanı yöneticisi değil. Demo şifre ile düzenleme ekranını açabilirsiniz.`,
        );
      }
    } catch (err) {
      console.error('Google sign-in error:', err);
      setAuthError('Google girişi tamamlanamadı. Lütfen tekrar deneyin.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setDemoUnlocked(false);
    if (user) {
      try {
        await signOutAdmin();
      } catch (err) {
        console.error('Sign out error:', err);
      }
    }
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjTitleEn('');
    setProjSummary('');
    setProjSummaryEn('');
    setProjCategory('mobility');
    setProjCode('KA121-SCH');
    setProjYear('2025–2026');
    setProjImageUrl('');
  };

  const startEditProject = (p: ProjectRecord) => {
    setEditingProjectId(p.id);
    setProjTitle(p.title);
    setProjTitleEn(p.titleEn ?? '');
    setProjSummary(p.summary);
    setProjSummaryEn(p.summaryEn ?? '');
    setProjCategory(p.category);
    setProjCode(p.programCode);
    setProjYear(p.year);
    setProjImageUrl(p.imageUrl);
    setTab('projects');
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    const title = projTitle.trim();
    const summary = projSummary.trim();
    const imgUrl = projImageUrl.trim();

    if (title.length < FIELD_LIMITS.project.titleMin || summary.length < FIELD_LIMITS.project.summaryMin) {
      flash('error', 'Lütfen proje başlığı (en az 2) ve özetini (en az 10 karakter) doldurun.');
      return;
    }
    if (!isValidImageUrl(imgUrl)) {
      flash('error', 'Fotoğraf URL’si boş bırakılabilir veya geçerli bir https:// adresi olmalıdır.');
      return;
    }

    setSaving(true);
    try {
      if (isLiveAdmin && user) {
        const payload = {
          title: title.slice(0, FIELD_LIMITS.project.titleMax),
          titleEn: projTitleEn.trim().slice(0, FIELD_LIMITS.project.titleMax),
          summary: summary.slice(0, FIELD_LIMITS.project.summaryMax),
          summaryEn: projSummaryEn.trim().slice(0, FIELD_LIMITS.project.summaryMax),
          category: projCategory,
          programCode: projCode.trim().slice(0, FIELD_LIMITS.project.programCodeMax) || 'Erasmus+',
          year: projYear.trim().slice(0, FIELD_LIMITS.project.yearMax) || '2025–2026',
          imageUrl: imgUrl.slice(0, FIELD_LIMITS.project.imageUrlMax),
          featured: true,
          sortOrder: editingProjectId ? (projects.find((x) => x.id === editingProjectId)?.sortOrder ?? 10) : projects.length + 1,
          i18nKey: editingProjectId ? (projects.find((x) => x.id === editingProjectId)?.i18nKey ?? '') : '',
          updatedAt: serverTimestamp(),
        };

        const existingRemote = editingProjectId && !editingProjectId.startsWith('seed-') && !editingProjectId.startsWith('local-');
        if (existingRemote) {
          try {
            await updateDoc(doc(db, 'projects', editingProjectId), payload);
          } catch (err) {
            handleFirestoreError(err, OperationType.UPDATE, `projects/${editingProjectId}`);
          }
        } else {
          try {
            await addDoc(collection(db, 'projects'), {
              ...payload,
              authorId: user.uid,
              createdAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, 'projects');
          }
        }
        await onRefreshPublicData();
        flash('success', existingRemote ? 'Proje güncellendi.' : 'Yeni proje eklendi.');
      } else {
        const nextProject: ProjectRecord = {
          id: editingProjectId ?? `local-proj-${Date.now()}`,
          title: title.slice(0, FIELD_LIMITS.project.titleMax),
          titleEn: projTitleEn.trim().slice(0, FIELD_LIMITS.project.titleMax),
          summary: summary.slice(0, FIELD_LIMITS.project.summaryMax),
          summaryEn: projSummaryEn.trim().slice(0, FIELD_LIMITS.project.summaryMax),
          category: projCategory,
          programCode: projCode.trim().slice(0, FIELD_LIMITS.project.programCodeMax) || 'Erasmus+',
          year: projYear.trim().slice(0, FIELD_LIMITS.project.yearMax) || '2025–2026',
          imageUrl: imgUrl.slice(0, FIELD_LIMITS.project.imageUrlMax),
          featured: true,
          sortOrder: editingProjectId
            ? projects.find((x) => x.id === editingProjectId)?.sortOrder ?? 10
            : projects.length + 1,
          i18nKey: '',
          authorId: 'demo-preview',
        };
        const updated = editingProjectId
          ? projects.map((p) => (p.id === editingProjectId ? nextProject : p))
          : [...projects, nextProject];
        onLocalProjectsChange(updated);
        flash('success', editingProjectId ? 'Proje güncellendi.' : 'Yeni proje eklendi.');
      }
      resetProjectForm();
    } catch (err) {
      console.error('Project save error:', err);
      flash('error', 'Proje kaydedilirken bir hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (project: ProjectRecord) => {
    setSaving(true);
    try {
      if (isLiveAdmin && !project.id.startsWith('seed-') && !project.id.startsWith('local-')) {
        try {
          await deleteDoc(doc(db, 'projects', project.id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `projects/${project.id}`);
        }
        await onRefreshPublicData();
      } else {
        onLocalProjectsChange(projects.filter((p) => p.id !== project.id));
      }
      flash('success', 'Proje silindi.');
      setConfirmDeleteId(null);
      if (editingProjectId === project.id) resetProjectForm();
    } catch (err) {
      console.error('Project delete error:', err);
      flash('error', 'Proje silinemedi.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAnnouncement = async (e: FormEvent) => {
    e.preventDefault();
    const title = annTitle.trim();
    const body = annBody.trim();
    if (title.length < FIELD_LIMITS.announcement.titleMin || body.length < FIELD_LIMITS.announcement.bodyMin) {
      flash('error', 'Lütfen duyuru başlığı (en az 3) ve içeriğini (en az 10 karakter) doldurun.');
      return;
    }

    setSaving(true);
    try {
      if (isLiveAdmin && user) {
        try {
          await addDoc(collection(db, 'announcements'), {
            title: title.slice(0, FIELD_LIMITS.announcement.titleMax),
            titleEn: annTitleEn.trim().slice(0, FIELD_LIMITS.announcement.titleMax),
            body: body.slice(0, FIELD_LIMITS.announcement.bodyMax),
            bodyEn: annBodyEn.trim().slice(0, FIELD_LIMITS.announcement.bodyMax),
            category: annCategory,
            publishDate: annPublishDate.trim().slice(0, FIELD_LIMITS.announcement.dateMax) || '2026-03-15',
            deadline: annDeadline.trim().slice(0, FIELD_LIMITS.announcement.dateMax),
            pinned: annPinned,
            i18nKey: '',
            authorId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, 'announcements');
        }
        await onRefreshPublicData();
      } else {
        const next: AnnouncementRecord = {
          id: `local-ann-${Date.now()}`,
          title: title.slice(0, FIELD_LIMITS.announcement.titleMax),
          titleEn: annTitleEn.trim().slice(0, FIELD_LIMITS.announcement.titleMax),
          body: body.slice(0, FIELD_LIMITS.announcement.bodyMax),
          bodyEn: annBodyEn.trim().slice(0, FIELD_LIMITS.announcement.bodyMax),
          category: annCategory,
          publishDate: annPublishDate.trim().slice(0, FIELD_LIMITS.announcement.dateMax) || '2026-03-15',
          deadline: annDeadline.trim().slice(0, FIELD_LIMITS.announcement.dateMax),
          pinned: annPinned,
          i18nKey: '',
          authorId: 'demo-preview',
        };
        onLocalAnnouncementsChange([next, ...announcements]);
      }
      flash('success', 'Yeni duyuru eklendi.');
      setAnnTitle('');
      setAnnTitleEn('');
      setAnnBody('');
      setAnnBodyEn('');
      setAnnDeadline('');
      setAnnPinned(false);
    } catch (err) {
      console.error('Announcement save error:', err);
      flash('error', 'Duyuru eklenirken bir hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAnnouncement = async (item: AnnouncementRecord) => {
    setSaving(true);
    try {
      if (isLiveAdmin && !item.id.startsWith('seed-') && !item.id.startsWith('local-')) {
        try {
          await deleteDoc(doc(db, 'announcements', item.id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `announcements/${item.id}`);
        }
        await onRefreshPublicData();
      } else {
        onLocalAnnouncementsChange(announcements.filter((a) => a.id !== item.id));
      }
      flash('success', 'Duyuru silindi.');
      setConfirmDeleteId(null);
    } catch (err) {
      console.error('Announcement delete error:', err);
      flash('error', 'Duyuru silinemedi.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateInquiryStatus = async (inquiry: PartnershipInquiryRecord, status: InquiryStatus) => {
    if (isLiveAdmin) {
      try {
        await updateDoc(doc(db, 'partnerships', inquiry.id), {
          status,
          updatedAt: serverTimestamp(),
        });
        setLiveInquiries((curr) =>
          curr.map((item) => (item.id === inquiry.id ? { ...item, status } : item)),
        );
        flash('success', `Durum "${STATUS_LABELS[status]}" olarak güncellendi.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `partnerships/${inquiry.id}`);
      }
    } else {
      const updated = displayedInquiries.map((item) =>
        item.id === inquiry.id ? { ...item, status } : item,
      );
      onLocalInquiriesChange(updated);
      flash('success', 'Durum güncellendi.');
    }
  };

  const handleDeleteInquiry = async (inquiry: PartnershipInquiryRecord) => {
    if (isLiveAdmin) {
      try {
        await deleteDoc(doc(db, 'partnerships', inquiry.id));
        setLiveInquiries((curr) => curr.filter((i) => i.id !== inquiry.id));
        flash('success', 'Mesaj silindi.');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `partnerships/${inquiry.id}`);
      }
    } else {
      onLocalInquiriesChange(displayedInquiries.filter((i) => i.id !== inquiry.id));
      flash('success', 'Mesaj silindi.');
    }
    setConfirmDeleteId(null);
  };

  const displayedInquiries = isLiveAdmin
    ? liveInquiries
    : localInquiries.length > 0
      ? localInquiries
      : DEMO_PREVIEW_INQUIRIES;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-heading"
    >
      <div className="w-full h-full sm:h-auto sm:max-h-[92vh] sm:max-w-5xl bg-[#050914] text-white sm:rounded-xl shadow-2xl border border-white/15 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#03050C] border-b border-white/12 px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <EuFlag className="w-9 h-6 rounded-[1px] border border-white/20 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <ErasmusWordmark compact />
                <span className="text-xs font-semibold text-slate-400">· Yönetim</span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {isLiveAdmin
                  ? `Canlı Firestore · ${user?.email}`
                  : demoUnlocked
                    ? 'Demo Önizleme Oturumu'
                    : 'Yönetici Girişi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Çıkış</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Yönetim panelini kapat"
              className="w-9 h-9 rounded-md hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!isAuthenticated ? (
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
            <div className="w-full max-w-md bg-[#0A1022] rounded-xl border border-white/12 p-6 sm:p-8">
              <div className="w-11 h-11 rounded-lg bg-[#003399] border border-sky-400/30 text-[#FFCC00] flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-1.5">
                Yönetici Girişi
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Gerçek fotoğraf, şarkı/YouTube linki, sosyal medya adresi, proje ve duyuru içeriklerini güncellemek için giriş yapın.
              </p>

              {authError && (
                <div className="mb-5 p-3 rounded-md bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={authBusy}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#0044CC] hover:bg-[#0055FF] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-[#FFCC00]" />
                <span>{authBusy ? 'Bağlanıyor...' : 'Google ile Canlı Yönetici Girişi'}</span>
              </button>

              <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
                <div className="h-px bg-white/12 flex-1" />
                <span>veya şifre ile</span>
                <div className="h-px bg-white/12 flex-1" />
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-3">
                <div>
                  <label htmlFor="admin-demo-pass" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Yönetim Şifresi
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="admin-demo-pass"
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="igmo2026"
                      autoComplete="off"
                      className="w-full pl-9 pr-3 py-2.5 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md transition-colors cursor-pointer"
                >
                  Şifre ile Paneli Aç
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Tabs */}
            <div className="bg-[#070C1A] border-b border-white/12 px-5 sm:px-6 flex items-center gap-1 overflow-x-auto shrink-0">
              <button
                type="button"
                onClick={() => setTab('projects')}
                className={`inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'projects' ? 'border-[#FFCC00] text-white' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <FolderPlus className="w-4 h-4" />
                <span>Projeler ({projects.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('media')}
                className={`inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'media' ? 'border-[#FFCC00] text-white' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Music className="w-4 h-4" />
                <span>Şarkılar & Sosyal</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('announcements')}
                className={`inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'announcements' ? 'border-[#FFCC00] text-white' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Megaphone className="w-4 h-4" />
                <span>Duyurular ({announcements.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('inquiries')}
                className={`inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'inquiries' ? 'border-[#FFCC00] text-white' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Inbox className="w-4 h-4" />
                <span>Gelen Mesajlar ({displayedInquiries.length})</span>
              </button>
            </div>

            {notice && (
              <div
                className={`mx-5 sm:mx-6 mt-4 px-4 py-2.5 rounded-md text-sm flex items-center gap-2 border shrink-0 ${
                  notice.kind === 'success'
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                    : 'bg-red-950/60 border-red-500/40 text-red-200'
                }`}
              >
                {notice.kind === 'success' ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{notice.text}</span>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {tab === 'projects' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleSaveProject}
                    className="lg:col-span-5 bg-[#0A1022] border border-white/12 rounded-xl p-5 space-y-4 self-start"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-white">
                        {editingProjectId ? 'Projeyi Düzenle' : 'Yeni Proje Ekle'}
                      </h3>
                      {editingProjectId && (
                        <button type="button" onClick={resetProjectForm} className="text-xs text-slate-400 hover:text-white cursor-pointer">
                          İptal
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Proje Başlığı (TR) *</label>
                      <input type="text" required maxLength={FIELD_LIMITS.project.titleMax} value={projTitle} onChange={(e) => setProjTitle(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Proje Başlığı (EN)</label>
                      <input type="text" maxLength={FIELD_LIMITS.project.titleMax} value={projTitleEn} onChange={(e) => setProjTitleEn(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Kategori</label>
                        <select value={projCategory} onChange={(e) => setProjCategory(e.target.value as ProjectCategory)} className="w-full px-2.5 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none">
                          <option value="digital">Dijital Farkındalık</option>
                          <option value="wellbeing">Psikososyal Destek</option>
                          <option value="drama">Yaratıcı Drama</option>
                          <option value="mobility">Hareketlilik</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Program Kodu</label>
                        <input type="text" maxLength={FIELD_LIMITS.project.programCodeMax} value={projCode} onChange={(e) => setProjCode(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Dönem / Yıl</label>
                      <input type="text" maxLength={FIELD_LIMITS.project.yearMax} value={projYear} onChange={(e) => setProjYear(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md tabular-nums focus:border-sky-400 focus:outline-none" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Gerçek Okul Fotoğrafı URL’si (Boşsa grafik tasarım görünür)
                      </label>
                      <input type="text" maxLength={FIELD_LIMITS.project.imageUrlMax} value={projImageUrl} onChange={(e) => setProjImageUrl(e.target.value)} placeholder="https://... (opsiyonel)" className="w-full px-3 py-2 text-xs text-white bg-[#03050C] border border-white/15 rounded-md font-mono focus:border-sky-400 focus:outline-none" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Özet (TR) *</label>
                      <textarea rows={3} required maxLength={FIELD_LIMITS.project.summaryMax} value={projSummary} onChange={(e) => setProjSummary(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Özet (EN)</label>
                      <textarea rows={2} maxLength={FIELD_LIMITS.project.summaryMax} value={projSummaryEn} onChange={(e) => setProjSummaryEn(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>

                    <button type="submit" disabled={saving} className="w-full py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md cursor-pointer disabled:opacity-60">
                      {saving ? 'Kaydediliyor...' : editingProjectId ? 'Güncelle' : 'Projeyi Ekle'}
                    </button>
                  </form>

                  <div className="lg:col-span-7 space-y-3">
                    {projects.map((p) => (
                      <div key={p.id} className="bg-[#0A1022] border border-white/12 rounded-xl p-4 flex gap-4 items-start">
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-bold text-[#FFCC00] tabular-nums mb-1">
                            {p.programCode} · {p.year}
                          </div>
                          <h4 className="text-sm font-bold text-white leading-snug mb-1">{p.title}</h4>
                          <p className="text-xs text-slate-300 line-clamp-2">{p.summary}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button type="button" onClick={() => startEditProject(p)} aria-label="Düzenle" className="p-2 text-slate-400 hover:text-sky-300 hover:bg-white/10 rounded-md cursor-pointer">
                            <Pencil className="w-4 h-4" />
                          </button>
                          {confirmDeleteId === p.id ? (
                            <button type="button" onClick={() => handleDeleteProject(p)} className="px-2.5 py-1.5 text-xs font-bold bg-red-600 text-white rounded-md cursor-pointer">
                              Sil
                            </button>
                          ) : (
                            <button type="button" onClick={() => setConfirmDeleteId(p.id)} aria-label="Sil" className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/40 rounded-md cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'media' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Edit Songs / Videos */}
                  <div className="bg-[#0A1022] border border-white/12 rounded-xl p-5 space-y-4">
                    <h3 className="font-display text-base font-bold text-white">
                      Şarkı & Video Linkleri
                    </h3>
                    <p className="text-xs text-slate-400">
                      Gerçek YouTube, Spotify veya ses bağlantılarınızı ekleyin; kaydedildiğinde medya kartlarında doğrudan açılır.
                    </p>
                    {mediaItems.map((m, idx) => (
                      <div key={m.id} className="pt-3 border-t border-white/10 space-y-2">
                        <input
                          type="text"
                          value={m.title}
                          onChange={(e) => {
                            const next = [...mediaItems];
                            next[idx] = { ...m, title: e.target.value };
                            onMediaItemsChange(next);
                          }}
                          className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none"
                        />
                        <input
                          type="url"
                          value={m.url}
                          placeholder="https://youtube.com/... (gerçek şarkı/video linki)"
                          onChange={(e) => {
                            const next = [...mediaItems];
                            next[idx] = { ...m, url: e.target.value };
                            onMediaItemsChange(next);
                          }}
                          className="w-full px-3 py-2 text-xs text-sky-200 bg-[#03050C] border border-white/15 rounded-md font-mono focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Edit Social Media Channels */}
                  <div className="bg-[#0A1022] border border-white/12 rounded-xl p-5 space-y-4">
                    <h3 className="font-display text-base font-bold text-white">
                      Sosyal Medya Hesapları
                    </h3>
                    <p className="text-xs text-slate-400">
                      Okulunuzun gerçek Instagram, YouTube, X ve eTwinning / MEB adreslerini güncelleyin.
                    </p>
                    {socialChannels.map((ch, idx) => (
                      <div key={ch.id} className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 mb-1">{ch.label} Adı</label>
                          <input
                            type="text"
                            value={ch.handle}
                            onChange={(e) => {
                              const next = [...socialChannels];
                              next[idx] = { ...ch, handle: e.target.value };
                              onSocialChannelsChange(next);
                            }}
                            className="w-full px-3 py-2 text-xs text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 mb-1">Bağlantı (https://)</label>
                          <input
                            type="url"
                            value={ch.url}
                            onChange={(e) => {
                              const next = [...socialChannels];
                              next[idx] = { ...ch, url: e.target.value };
                              onSocialChannelsChange(next);
                            }}
                            className="w-full px-3 py-2 text-xs text-sky-200 bg-[#03050C] border border-white/15 rounded-md font-mono focus:border-sky-400 focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'announcements' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form onSubmit={handleSaveAnnouncement} className="lg:col-span-5 bg-[#0A1022] border border-white/12 rounded-xl p-5 space-y-4 self-start">
                    <h3 className="font-display text-base font-bold text-white">Yeni Duyuru Yayınla</h3>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Başlık (TR) *</label>
                      <input type="text" required maxLength={FIELD_LIMITS.announcement.titleMax} value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Başlık (EN)</label>
                      <input type="text" maxLength={FIELD_LIMITS.announcement.titleMax} value={annTitleEn} onChange={(e) => setAnnTitleEn(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Tür</label>
                        <select value={annCategory} onChange={(e) => setAnnCategory(e.target.value as AnnouncementCategory)} className="w-full px-2.5 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none">
                          <option value="exam">Seçme Sınavı</option>
                          <option value="mobility">Hareketlilik</option>
                          <option value="result">Sonuç</option>
                          <option value="general">Genel</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Yayın Tarihi</label>
                        <input type="date" value={annPublishDate} onChange={(e) => setAnnPublishDate(e.target.value)} className="w-full px-2.5 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Son Tarih / Sınav</label>
                      <input type="date" value={annDeadline} onChange={(e) => setAnnDeadline(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">İçerik (TR) *</label>
                      <textarea rows={3} required maxLength={FIELD_LIMITS.announcement.bodyMax} value={annBody} onChange={(e) => setAnnBody(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">İçerik (EN)</label>
                      <textarea rows={2} maxLength={FIELD_LIMITS.announcement.bodyMax} value={annBodyEn} onChange={(e) => setAnnBodyEn(e.target.value)} className="w-full px-3 py-2 text-sm text-white bg-[#03050C] border border-white/15 rounded-md focus:border-sky-400 focus:outline-none" />
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                      <input type="checkbox" checked={annPinned} onChange={(e) => setAnnPinned(e.target.checked)} className="rounded border-white/25 bg-[#03050C] text-[#FFCC00]" />
                      <span>Öne çıkar</span>
                    </label>
                    <button type="submit" disabled={saving} className="w-full py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md cursor-pointer disabled:opacity-60">
                      {saving ? 'Yayınlanıyor...' : 'Duyuruyu Yayınla'}
                    </button>
                  </form>

                  <div className="lg:col-span-7 space-y-3">
                    {announcements.map((a) => (
                      <div key={a.id} className="bg-[#0A1022] border border-white/12 rounded-xl p-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400 mb-1 tabular-nums">
                            {a.pinned && <Pin className="w-3.5 h-3.5 text-[#FFCC00]" />}
                            <span className="text-sky-300 font-semibold uppercase tracking-wide">{a.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{a.publishDate}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white mb-1">{a.title}</h4>
                          <p className="text-xs text-slate-300 leading-relaxed">{a.body}</p>
                        </div>
                        <div className="shrink-0">
                          {confirmDeleteId === a.id ? (
                            <button type="button" onClick={() => handleDeleteAnnouncement(a)} className="px-2.5 py-1.5 text-xs font-bold bg-red-600 text-white rounded-md cursor-pointer">
                              Sil
                            </button>
                          ) : (
                            <button type="button" onClick={() => setConfirmDeleteId(a.id)} aria-label="Sil" className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/40 rounded-md cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'inquiries' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Ev Sahibi Okullardan Gelen Mesajlar & Davetler
                    </h3>
                    <p className="text-xs text-slate-400">
                      {isLiveAdmin
                        ? 'Firestore üzerinden güvenli yönetici erişimiyle listelenmektedir.'
                        : 'Örnek önizleme mesajları gösterilmektedir. Gerçek gelen mesajları görmek için yetkili Google hesabınızla giriş yapın.'}
                    </p>
                  </div>

                  {loadingInquiries ? (
                    <div className="bg-[#0A1022] border border-white/12 rounded-xl p-10 text-center text-sm text-slate-400">
                      Mesajlar yükleniyor...
                    </div>
                  ) : displayedInquiries.length === 0 ? (
                    <div className="bg-[#0A1022] border border-white/12 rounded-xl p-10 text-center text-sm text-slate-400">
                      Henüz gelen bir mesaj bulunmuyor.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {displayedInquiries.map((inq) => (
                        <div key={inq.id} className="bg-[#0A1022] border border-white/12 rounded-xl p-5">
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                            <div>
                              <h4 className="text-base font-bold text-white">{inq.institutionName}</h4>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 mt-1 tabular-nums">
                                <span className="font-semibold text-slate-200">{inq.country}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono text-[#FFCC00]">OID: {inq.oidCode || '—'}</span>
                                <span aria-hidden="true">·</span>
                                <span>{inq.projectType}</span>
                                <span aria-hidden="true">·</span>
                                <span>{formatDateValue(inq.createdAt, inq.createdAtIso)}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                aria-label="Durum"
                                value={inq.status}
                                onChange={(e) => handleUpdateInquiryStatus(inq, e.target.value as InquiryStatus)}
                                className={`px-2.5 py-1.5 text-xs bg-[#03050C] border border-white/15 rounded-md focus:outline-none ${STATUS_COLORS[inq.status]}`}
                              >
                                <option value="new">Yeni</option>
                                <option value="reviewed">İncelendi</option>
                                <option value="accepted">Olumlu</option>
                                <option value="archived">Arşiv</option>
                              </select>
                              {confirmDeleteId === inq.id ? (
                                <button type="button" onClick={() => handleDeleteInquiry(inq)} className="px-2.5 py-1.5 text-xs font-bold bg-red-600 text-white rounded-md cursor-pointer">
                                  Sil
                                </button>
                              ) : (
                                <button type="button" onClick={() => setConfirmDeleteId(inq.id)} aria-label="Sil" className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-950/40 rounded-md cursor-pointer">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-sm text-slate-200 leading-relaxed mb-3">{inq.message}</p>
                          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                            <a href={`mailto:${inq.contactEmail}`} className="font-semibold text-sky-300 hover:underline">
                              {inq.contactEmail}
                            </a>
                            <span>Dil: {inq.language.toUpperCase()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
