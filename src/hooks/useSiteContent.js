import { useState, useEffect, useCallback } from "react";
import { base44 } from "@/api/base44Client";
import { portfolioData } from "@/lib/portfolioData";

/**
 * Loads the single SiteContent record and merges it over the static
 * portfolioData defaults, so the app always has full content even before
 * the admin saves anything. Provides a save() that upserts the record.
 */
export function useSiteContent() {
  const [content, setContent] = useState(portfolioData);
  const [recordId, setRecordId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const fromCache = () => {
      try {
        const raw = localStorage.getItem("ayan_site_content_cache");
        if (raw) return JSON.parse(raw);
      } catch {}
      return null;
    };
    try {
      const records = await base44.entities.SiteContent.list();
      if (records.length > 0) {
        setRecordId(records[0].id);
        const merged = { ...portfolioData, ...(records[0].content || {}) };
        setContent(merged);
        try {
          localStorage.setItem(
            "ayan_site_content_cache",
            JSON.stringify(records[0].content || {})
          );
        } catch {}
      } else {
        setContent(portfolioData);
      }
    } catch {
      const cached = fromCache();
      setContent(cached ? { ...portfolioData, ...cached } : portfolioData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (newContent) => {
      setSaving(true);
      try {
        if (recordId) {
          await base44.entities.SiteContent.update(recordId, { content: newContent });
        } else {
          const rec = await base44.entities.SiteContent.create({ content: newContent });
          setRecordId(rec.id);
        }
        setContent({ ...portfolioData, ...newContent });
      } finally {
        setSaving(false);
      }
    },
    [recordId]
  );

  return { content, save, loading, saving, reload: load };
}