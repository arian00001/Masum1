import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { base44 } from "@/api/base44Client";
import { Save, Lock, Check, Loader2, Download, FileArchive } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useAdminUnlocked, clearAdminUnlock } from "@/lib/adminUnlock";
import Field from "@/components/admin/Field";
import ImageInput from "@/components/admin/ImageInput";
import ListEditor from "@/components/admin/ListEditor";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import AdminGate from "@/components/admin/AdminGate";
import AdminReports from "@/components/admin/AdminReports";
import AdminUsers from "@/components/admin/AdminUsers";
import AdminClientProjects from "@/components/admin/AdminClientProjects";
import { useToast } from "@/components/ui/use-toast";
import { socialPlatformOptions } from "@/lib/socialIcons";
import { collectMediaUrls, downloadAllMedia } from "@/lib/downloadMedia";

const TABS = ["Brand", "Profile", "Contact", "Stats", "Skills", "Projects", "Experience", "Certificates", "Gallery", "Services", "Testimonials", "Awards", "Press", "Reports", "Users", "Clients", "Source Code"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Admin() {
  const { content, save, saving, loading } = useSiteContent();
  const { toast } = useToast();
  const [draft, setDraft] = useState(content);
  const [tab, setTab] = useState("Profile");
  const { authChecked } = useAuth();
  const [justUnlocked, setJustUnlocked] = useState(false);
  const unlocked = useAdminUnlocked() || justUnlocked;
  const [savedFlash, setSavedFlash] = useState(false);
  const [confirmSave, setConfirmSave] = useState(false);
  const [mediaDownloading, setMediaDownloading] = useState(false);
  const [mediaProgress, setMediaProgress] = useState("");

  const handleDownloadMedia = async () => {
    const urls = collectMediaUrls(content);
    if (!urls.length) return;
    setMediaDownloading(true);
    try {
      await downloadAllMedia(urls, (i, n) => setMediaProgress(`Downloading ${i}/${n}`));
      setMediaProgress("Done");
    } finally {
      setTimeout(() => { setMediaDownloading(false); setMediaProgress(""); }, 1200);
    }
  };

  useEffect(() => {
    setDraft(content);
  }, [content]);

  // Re-entering /admin always requires the password — clear the session
  // unlock as soon as the panel is left.
  useEffect(() => () => clearAdminUnlock(), []);

  const setDev = (k, v) => setDraft((d) => ({ ...d, developer: { ...d.developer, [k]: v } }));
  const setContact = (k, v) => setDraft((d) => ({ ...d, contact: { ...(d.contact || {}), [k]: v } }));
  const setBrand = (k, v) => setDraft((d) => ({ ...d, brand: { ...(d.brand || {}), [k]: v } }));

  const [sourceDlLoading, setSourceDlLoading] = useState(false);

  const handleDownloadSource = async () => {
    const uri = draft.brand?.sourceZipUri;
    if (!uri) {
      toast({ variant: "destructive", title: "Not available", description: "No source snapshot is stored yet." });
      return;
    }
    setSourceDlLoading(true);
    try {
      const r = await base44.integrations.Core.CreateFileSignedUrl({ file_uri: uri, expires_in: 300 });
      const signed = r?.signed_url || r?.signedUrl;
      if (!signed) throw new Error("No signed URL returned");
      const a = document.createElement("a");
      a.href = signed;
      a.download = draft.brand?.sourceZipName || "source.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      toast({ variant: "destructive", title: "Download failed", description: e?.message || "Could not generate download link." });
    } finally {
      setSourceDlLoading(false);
    }
  };

  const doSave = async () => {
    setConfirmSave(false);
    try {
      await save(draft);
      setSavedFlash(true);
      toast({ title: "Saved", description: "Portfolio content updated successfully." });
      setTimeout(() => setSavedFlash(false), 2000);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Save failed",
        description: e?.message || "Could not save content. Please try again.",
      });
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-[#0A0A0A]/40" />
      </div>
    );
  }

  if (!unlocked) {
    return <AdminGate onUnlock={() => setJustUnlocked(true)} />;
  }

  return (
    <div className="px-5 pt-16 max-w-md mx-auto pb-32">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-mono-cyber font-black tracking-tighter text-[#0A0A0A]">
            ADMIN<span className="text-[#a8cc3b]">.</span>
          </h1>
          <p className="text-[#0A0A0A]/50 text-xs mt-0.5">Edit your portfolio content</p>
        </div>
        <motion.button
          onClick={() => setConfirmSave(true)}
          disabled={saving}
          whileTap={{ scale: 0.95 }}
          className="bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs px-4 py-3 rounded-xl flex items-center gap-1.5 disabled:opacity-50"
        >
          {savedFlash ? (
            <><Check size={14} /> SAVED</>
          ) : saving ? (
            <><Loader2 size={14} className="animate-spin" /> SAVING</>
          ) : (
            <><Save size={14} /> SAVE</>
          )}
        </motion.button>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex gap-1.5 overflow-x-auto cyber-scroll pb-3 mb-5 -mx-5 px-5">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-shrink-0 px-3 py-2 rounded-full text-[11px] font-mono-cyber font-bold transition-all ${
              tab === t ? "bg-[#D8FF4F] text-[#0A0A0A]" : "neu-raised text-[#0A0A0A]/50 hover:text-[#0A0A0A]"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </motion.div>

      <motion.button
        onClick={handleDownloadMedia}
        disabled={mediaDownloading}
        whileTap={{ scale: 0.97 }}
        className="w-full neu-btn text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 mb-5 disabled:opacity-60"
      >
        {mediaDownloading ? <><Loader2 size={14} className="animate-spin" /> {mediaProgress}</> : <><Download size={14} /> DOWNLOAD ALL MEDIA</>}
      </motion.button>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {tab === "Brand" && (
            <div className="space-y-4">
              <Field label="Logo text (e.g. DEV // AYAN)" value={draft.brand?.logoText} onChange={(v) => setBrand("logoText", v)} />
              <Field label="Hero prefix (line 1)" value={draft.brand?.heroPrefix} onChange={(v) => setBrand("heroPrefix", v)} />
              <Field label="Hero title (line 2)" value={draft.brand?.heroTitle} onChange={(v) => setBrand("heroTitle", v)} />
              <Field label="Welcome video badge 1 (URL)" value={draft.brand?.welcomeVideo1} onChange={(v) => setBrand("welcomeVideo1", v)} />
              <Field label="Welcome video badge 2 (URL)" value={draft.brand?.welcomeVideo2} onChange={(v) => setBrand("welcomeVideo2", v)} />
              <Field label="Version badge" value={draft.brand?.version} onChange={(v) => setBrand("version", v)} />
              <Field label="Marquee items (comma separated)" value={(draft.brand?.marquee || []).join(", ")} onChange={(v) => setBrand("marquee", v.split(",").map((s) => s.trim()).filter(Boolean))} />
              <Field label="Google Analytics ID (G-XXXXXX)" value={draft.brand?.gaId} onChange={(v) => setBrand("gaId", v)} />
              <Field label="Made by (footer credit)" value={draft.brand?.madeBy} onChange={(v) => setBrand("madeBy", v)} />
              <Field label="Footer line" value={draft.brand?.footerLine} onChange={(v) => setBrand("footerLine", v)} />
              <Field label="Footer motto" value={draft.brand?.motto} onChange={(v) => setBrand("motto", v)} />
              <Field label="Footer year" value={draft.brand?.year} onChange={(v) => setBrand("year", v)} />
              <Field label="🔧 Maintenance mode (turns off entire app)" type="toggle" value={draft.brand?.maintenanceMode} onChange={(v) => setBrand("maintenanceMode", v)} />
              <Field label="Maintenance message (shown on upgrade page)" multiline value={draft.brand?.maintenanceMessage} onChange={(v) => setBrand("maintenanceMessage", v)} />
            </div>
          )}

          {tab === "Profile" && (
            <div className="space-y-4">
              <Field label="Name" value={draft.developer?.name} onChange={(v) => setDev("name", v)} />
              <Field label="Role" value={draft.developer?.role} onChange={(v) => setDev("role", v)} />
              <Field label="Tagline" value={draft.developer?.tagline} onChange={(v) => setDev("tagline", v)} />
              <Field label="Bio" multiline value={draft.developer?.bio} onChange={(v) => setDev("bio", v)} />
              <Field label="Location" value={draft.developer?.location} onChange={(v) => setDev("location", v)} />
              <ImageInput label="Avatar (upload or paste URL)" value={draft.developer?.avatar} onChange={(v) => setDev("avatar", v)} />
              <ImageInput label="Showcase image (premium profile banner)" value={draft.developer?.showcase_image} onChange={(v) => setDev("showcase_image", v)} />
              <Field label="Available for work" type="toggle" value={draft.developer?.available} onChange={(v) => setDev("available", v)} />
            </div>
          )}

          {tab === "Contact" && (
            <div className="space-y-4">
              <Field label="Email" value={draft.contact?.email} onChange={(v) => setContact("email", v)} />
              <Field label="Phone" value={draft.contact?.phone} onChange={(v) => setContact("phone", v)} />
              <Field label="Location" value={draft.contact?.location} onChange={(v) => setContact("location", v)} />
              <div>
                <p className="text-xs font-mono-cyber tracking-wider text-[#0A0A0A]/60 mb-3">/ SOCIALS</p>
                <ListEditor
                  items={draft.contact?.socials || []}
                  onChange={(socials) => setContact("socials", socials)}
                  addLabel="Add social"
                  template={{ label: "GitHub", url: "" }}
                  fields={[
                    { key: "label", label: "Platform", type: "select", options: socialPlatformOptions },
                    { key: "url", label: "URL" },
                  ]}
                />
              </div>
            </div>
          )}

          {tab === "Stats" && (
            <ListEditor
              items={draft.stats || []}
              onChange={(stats) => setDraft((d) => ({ ...d, stats }))}
              addLabel="Add stat"
              template={{ label: "NEW", value: 0, suffix: "" }}
              fields={[
                { key: "label", label: "Label" },
                { key: "value", label: "Value", type: "number" },
                { key: "suffix", label: "Suffix" },
              ]}
            />
          )}

          {tab === "Skills" && (
            <ListEditor
              items={draft.skills || []}
              onChange={(skills) => setDraft((d) => ({ ...d, skills }))}
              addLabel="Add skill"
              template={{ name: "New Skill", level: 80, category: "Frontend" }}
              fields={[
                { key: "name", label: "Name" },
                { key: "level", label: "Level (0-100)", type: "number" },
                { key: "category", label: "Category" },
              ]}
            />
          )}

          {tab === "Projects" && (
            <ListEditor
              items={draft.projects || []}
              onChange={(projects) => setDraft((d) => ({ ...d, projects }))}
              addLabel="Add project"
              template={{ id: Date.now(), title: "NEW PROJECT", category: "Web App", year: "2026", description: "", image: "", tech: [], gallery: [], liveUrl: "", sourceUrl: "", videoUrl: "", featured: false }}
              fields={[
                { key: "title", label: "Title" },
                { key: "category", label: "Category" },
                { key: "year", label: "Year" },
                { key: "description", label: "Description", multiline: true },
                { key: "image", label: "Cover image", type: "image" },
                { key: "gallery", label: "Project gallery images", type: "images" },
                { key: "tech", label: "Tech (comma separated)", type: "tags" },
                { key: "liveUrl", label: "Live preview URL" },
                { key: "sourceUrl", label: "Source code (URL or upload zip/file)", type: "file" },
                { key: "videoUrl", label: "Preview video", type: "video" },
                { key: "featured", label: "Featured", type: "toggle" },
              ]}
            />
          )}

          {tab === "Experience" && (
            <ListEditor
              items={draft.experience || []}
              onChange={(experience) => setDraft((d) => ({ ...d, experience }))}
              addLabel="Add experience"
              template={{ company: "COMPANY", role: "Role", period: "2026 — Present", description: "", achievements: [] }}
              fields={[
                { key: "company", label: "Company" },
                { key: "role", label: "Role" },
                { key: "period", label: "Period" },
                { key: "description", label: "Description", multiline: true },
                { key: "achievements", label: "Achievements (comma separated)", type: "tags" },
              ]}
            />
          )}

          {tab === "Certificates" && (
            <ListEditor
              items={draft.certificates || []}
              onChange={(certificates) => setDraft((d) => ({ ...d, certificates }))}
              addLabel="Add certificate"
              template={{ name: "Certificate", issuer: "Issuer", year: "2026", verified: true }}
              fields={[
                { key: "name", label: "Name" },
                { key: "issuer", label: "Issuer" },
                { key: "year", label: "Year" },
                { key: "verified", label: "Verified", type: "toggle" },
              ]}
            />
          )}

          {tab === "Gallery" && (
            <ListEditor
              items={draft.gallery || []}
              onChange={(gallery) => setDraft((d) => ({ ...d, gallery }))}
              addLabel="Add image"
              template={{ url: "", span: "normal" }}
              fields={[
                { key: "url", label: "Image", type: "image" },
                { key: "span", label: "Span", type: "select", options: ["normal", "tall", "wide"] },
              ]}
            />
          )}

          {tab === "Services" && (
            <ListEditor
              items={draft.services || []}
              onChange={(services) => setDraft((d) => ({ ...d, services }))}
              addLabel="Add service"
              template={{ icon: "Code", title: "New Service", description: "", features: [] }}
              fields={[
                { key: "icon", label: "Icon", type: "select", options: ["Code", "Sparkles", "Boxes", "PenTool", "Server", "Smartphone"] },
                { key: "title", label: "Title" },
                { key: "description", label: "Description", multiline: true },
                { key: "features", label: "Features (comma separated)", type: "tags" },
              ]}
            />
          )}

          {tab === "Testimonials" && (
            <ListEditor
              items={draft.testimonials || []}
              onChange={(testimonials) => setDraft((d) => ({ ...d, testimonials }))}
              addLabel="Add testimonial"
              template={{ quote: "", author: "Name", role: "Role", avatar: "", rating: 5 }}
              fields={[
                { key: "quote", label: "Quote", multiline: true },
                { key: "author", label: "Author" },
                { key: "role", label: "Role / Company" },
                { key: "avatar", label: "Avatar", type: "image" },
                { key: "rating", label: "Rating (1-5)", type: "number" },
              ]}
            />
          )}

          {tab === "Awards" && (
            <ListEditor
              items={draft.awards || []}
              onChange={(awards) => setDraft((d) => ({ ...d, awards }))}
              addLabel="Add award"
              template={{ title: "Award", issuer: "Issuer", year: "2026", category: "Category" }}
              fields={[
                { key: "title", label: "Title" },
                { key: "issuer", label: "Issuer" },
                { key: "year", label: "Year" },
                { key: "category", label: "Category" },
              ]}
            />
          )}

          {tab === "Press" && (
            <ListEditor
              items={draft.press || []}
              onChange={(press) => setDraft((d) => ({ ...d, press }))}
              addLabel="Add press feature"
              template={{ outlet: "Outlet", title: "Headline", url: "", year: "2026" }}
              fields={[
                { key: "outlet", label: "Outlet" },
                { key: "title", label: "Headline" },
                { key: "url", label: "Article URL" },
                { key: "year", label: "Year" },
              ]}
            />
          )}

          {tab === "Reports" && <AdminReports />}

          {tab === "Users" && <AdminUsers />}

          {tab === "Clients" && <AdminClientProjects />}

          {tab === "Source Code" && (
            <div className="space-y-4">
              <div className="neu-raised rounded-2xl p-5 text-center">
                <FileArchive size={28} className="text-[#a8cc3b] mx-auto mb-2" />
                <p className="text-sm font-display font-bold text-[#0A0A0A]">Application source code</p>
                <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40 mt-1 leading-relaxed">
                  Download the complete source of this app — frontend, backend, assets, config &amp; package.json — as a single ZIP. Admin only.
                </p>
              </div>

              {draft.brand?.sourceZipUri ? (
                <div className="neu-raised rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="neu-raised w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileArchive size={16} className="text-[#a8cc3b]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#0A0A0A] font-medium truncate">{draft.brand?.sourceZipName || "source.zip"}</p>
                      <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40 truncate">
                        {draft.brand?.sourceZipFileCount ? `${draft.brand.sourceZipFileCount} files · ` : ""}
                        {draft.brand?.sourceZipSize ? `${(draft.brand.sourceZipSize / 1024 / 1024).toFixed(1)} MB · ` : ""}
                        Built {draft.brand?.sourceZipDate ? new Date(draft.brand.sourceZipDate).toLocaleString() : ""}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleDownloadSource}
                    disabled={sourceDlLoading}
                    className="w-full bg-[#D8FF4F] text-[#0A0A0A] font-mono-cyber font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {sourceDlLoading ? (
                      <><Loader2 size={14} className="animate-spin" /> PREPARING DOWNLOAD</>
                    ) : (
                      <><Download size={14} /> DOWNLOAD SOURCE CODE</>
                    )}
                  </button>
                  <p className="text-[9px] font-mono-cyber text-[#0A0A0A]/30 text-center leading-relaxed">
                    The file is private and only accessible to the admin. Tell me when you change the app so I can refresh this snapshot.
                  </p>
                </div>
              ) : (
                <div className="neu-raised rounded-2xl p-5 text-center">
                  <p className="text-[10px] font-mono-cyber text-[#0A0A0A]/40">No source snapshot is stored yet. Ask me to generate one.</p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {loading && (
        <p className="text-center text-[10px] font-mono-cyber text-[#0A0A0A]/30 mt-6">Loading saved content…</p>
      )}

      <ConfirmDialog
        open={confirmSave}
        title="Save changes?"
        message="This will update your live portfolio content with the current draft."
        confirmLabel="Save"
        onConfirm={doSave}
        onCancel={() => setConfirmSave(false)}
      />
    </div>
  );
}