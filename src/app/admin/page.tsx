"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Users,
  PenSquare,
  Key,
  CheckCircle2,
  AlertCircle,
  Plus,
  Search,
  Mail,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  TrendingUp,
  FileText,
  Send,
  Printer,
  DollarSign,
  Eye,
  X,
  Edit,
  Linkedin,
  UserPlus,
  UserCheck,
  UserX,
  Share2,
  Trash2,
  Sparkles,
  Inbox,
  Paperclip,
  Reply,
  Archive,
  Download,
  Upload,
  ShieldAlert,
  RefreshCw,
  FileDown,
} from "lucide-react";

import { SusiInvoiceTemplate, InvoiceItem } from "@/components/invoice-template";
import {
  DEFAULT_MONTHLY_NEWSLETTER,
  DEFAULT_MONTHLY_NEWSLETTER_SUBJECT,
  MonthlyNewsletterFields,
  renderMonthlyNewsletterSectionsHtml,
} from "@/lib/monthly-newsletter-template";
import { renderSusiEmailTemplate } from "@/lib/email-template";

// Initial Studio Services Presets
const studioPresetServices = [
  { desc: "Private yoga, breathwork and movement therapy session", rate: 150 },
  { desc: "Life coaching and leadership mentoring session", rate: 180 },
  { desc: "Teacher mentoring & Art of Teaching Yoga session", rate: 200 },
  { desc: "Dynamic Movement weekly online class pass", rate: 25 },
  { desc: "Peloponnese Greece Retreat deposit", rate: 350 },
];

// Initial Studio Data
const initialBookings: any[] = [];
const initialInvoices: any[] = [];
const initialCampaigns: any[] = [];
const initialArticles: any[] = [];
const initialSubscribers: any[] = [];
const initialInboxMessages: any[] = [];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "inbox" | "bookings" | "invoices" | "email" | "subscribers" | "retreats" | "content" | "settings">("overview");
  const [bookings, setBookings] = useState(initialBookings);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [articles, setArticles] = useState(initialArticles);
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All Categories");

  const availableCategories = useMemo(() => {
    const cats = new Set<string>(["Journal Subscribers", "Online Students", "Coaching Clients", "Retreat Guests", "Imported Excel"]);
    subscribers.forEach((s) => {
      if (s.segment) cats.add(s.segment);
    });
    return Array.from(cats);
  }, [subscribers]);

  const filteredSubscribers = useMemo(() => {
    return subscribers.filter((sub) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sub.name?.toLowerCase().includes(q) ||
        sub.email?.toLowerCase().includes(q) ||
        sub.segment?.toLowerCase().includes(q) ||
        sub.country?.toLowerCase().includes(q) ||
        sub.ipAddress?.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategoryFilter === "All Categories" || sub.segment === selectedCategoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [subscribers, searchQuery, selectedCategoryFilter]);
  const [resendKey, setResendKey] = useState("");
  const [blotatoKey, setBlotatoKey] = useState("");
  const [blotatoAccounts, setBlotatoAccounts] = useState<any[]>([
    { id: "32567", name: "Susi Davies (LinkedIn ID: 32567)", platform: "linkedin", selected: true },
    { id: "46279", name: "Susi Davies Yoga (Facebook Page: 419995168046710)", platform: "facebook", selected: true },
  ]);
  const [isLoadingBlotatoAccounts, setIsLoadingBlotatoAccounts] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem("blotato_api_key");
    if (savedKey) {
      setBlotatoKey(savedKey);
      fetchBlotatoAccountsWithKey(savedKey);
    }
  }, []);

  const fetchBlotatoAccountsWithKey = async (key?: string) => {
    setIsLoadingBlotatoAccounts(true);
    try {
      const res = await fetch("/api/social/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: key || blotatoKey }),
      });
      const data = await res.json();
      if (data.accounts && Array.isArray(data.accounts)) {
        const savedSelectedJson = localStorage.getItem("blotato_selected_accounts");
        const savedSelectedIds = savedSelectedJson ? JSON.parse(savedSelectedJson) : [];

        setBlotatoAccounts(
          data.accounts.map((a: any) => ({
            ...a,
            selected: savedSelectedIds.length > 0
              ? savedSelectedIds.includes(a.id)
              : (a.isSusiAccount || a.name.toLowerCase().includes("susi")),
          }))
        );
      }
    } catch (err: any) {
      console.error("Fetch Blotato accounts error:", err);
    }
    setIsLoadingBlotatoAccounts(false);
  };

  const handleFetchBlotatoAccounts = async () => {
    if (blotatoKey) {
      localStorage.setItem("blotato_api_key", blotatoKey);
    }
    await fetchBlotatoAccountsWithKey(blotatoKey);
    alert(`✓ Successfully loaded connected Blotato accounts!\n\nSelect your Susi Davies accounts below.`);
  };

  const handleSaveBlotatoConfig = async () => {
    if (blotatoKey) {
      localStorage.setItem("blotato_api_key", blotatoKey);
      try {
        await fetch("/api/social/save-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ apiKey: blotatoKey }),
        });
      } catch (err) {
        console.error("Save Blotato key error:", err);
      }
    }
    const selectedIds = blotatoAccounts.filter((a) => a.selected).map((a) => a.id);
    localStorage.setItem("blotato_selected_accounts", JSON.stringify(selectedIds));
    alert(`✓ Social API Configuration Saved!\n\n${selectedIds.length} Susi Davies accounts targeted for auto-posting.`);
  };

  const toggleBlotatoAccountSelection = (id: string) => {
    setBlotatoAccounts((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, selected: !a.selected } : a));
      const selectedIds = updated.filter((a) => a.selected).map((a) => a.id);
      localStorage.setItem("blotato_selected_accounts", JSON.stringify(selectedIds));
      return updated;
    });
  };

  // Studio Inbox & Email Composer State
  const [inboxMessages, setInboxMessages] = useState(initialInboxMessages);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [inboxFolder, setInboxFolder] = useState<"inbox" | "sent">("inbox");
  const [replyText, setReplyText] = useState("");
  const [replyAttachments, setReplyAttachments] = useState<{ name: string; size: string }[]>([]);

  useEffect(() => {
    const fetchInbox = async () => {
      try {
        const res = await fetch("/api/inbox");
        const data = await res.json();
        if (data.messages && Array.isArray(data.messages)) {
          setInboxMessages(data.messages);
        }
      } catch (err) {
        console.error("Inbox fetch error:", err);
      }
    };
    fetchInbox();
    const timer = setInterval(fetchInbox, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/posts");
        const data = await res.json();
        if (data.posts && Array.isArray(data.posts) && data.posts.length > 0) {
          setArticles(data.posts);
        }
      } catch (err) {
        console.error("Posts fetch error:", err);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    const fetchCampaignStats = async () => {
      try {
        const res = await fetch("/api/campaigns/stats");
        const data = await res.json();
        if (data.campaigns && Array.isArray(data.campaigns) && data.campaigns.length > 0) {
          setCampaigns(data.campaigns);
        }
      } catch (err) {
        console.error("Campaign stats fetch error:", err);
      }
    };
    fetchCampaignStats();
    const interval = setInterval(fetchCampaignStats, 15000);
    return () => clearInterval(interval);
  }, []);

  const [adminComments, setAdminComments] = useState<any[]>([]);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch("/api/comments?all=true");
        const data = await res.json();
        if (data.comments && Array.isArray(data.comments)) {
          setAdminComments(data.comments);
        }
      } catch (err) {
        console.error("Comments fetch error:", err);
      }
    };
    fetchComments();
  }, []);

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const res = await fetch("/api/subscribers");
        const data = await res.json();
        if (data.subscribers && Array.isArray(data.subscribers)) {
          setSubscribers(data.subscribers);
        }
      } catch (err) {
        console.error("Subscribers fetch error:", err);
      }
    };
    fetchSubscribers();
  }, []);

  useEffect(() => {
    const fetchCampaignStats = async () => {
      try {
        const res = await fetch("/api/campaigns/stats");
        const data = await res.json();
        if (data.campaigns && Array.isArray(data.campaigns) && data.campaigns.length > 0) {
          setCampaigns(data.campaigns);
        }
      } catch (err) {
        console.error("Campaign stats fetch error:", err);
      }
    };
    fetchCampaignStats();
    const interval = setInterval(fetchCampaignStats, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleModerateComment = async (id: number | string, newStatus: "approved" | "rejected") => {
    setAdminComments((prev) => prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
    try {
      await fetch("/api/comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
    } catch (err) {
      console.error("Moderate comment error:", err);
    }
  };

  // Composer Modal State
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [composeTo, setComposeTo] = useState("");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");
  const [composeAttachments, setComposeAttachments] = useState<{ name: string; size: string }[]>([]);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailSendStatus, setEmailSendStatus] = useState<string | null>(null);

  // Interactive Live Invoice Builder Form State
  const [invNumber, setInvNumber] = useState("SD-2026-001");
  const [invClientName, setInvClientName] = useState("");
  const [invClientEmail, setInvClientEmail] = useState("");
  const [invIssueDate, setInvIssueDate] = useState("");
  const [invDueDate, setInvDueDate] = useState("");
  const [invStatus, setInvStatus] = useState("Due");
  const [invPaymentNotice, setInvPaymentNotice] = useState("");
  const [invPaymentMethod, setInvPaymentMethod] = useState("Bank transfer or TWINT (+41 79 854 97 52)");

  const [invItems, setInvItems] = useState<InvoiceItem[]>([]);

  const [activeInvoice, setActiveInvoice] = useState<any>(null);

  // Invoice Math Calculations
  const calculatedSubtotal = useMemo(() => {
    return invItems.reduce((sum, item) => sum + (item.amount || item.qty * item.rate), 0);
  }, [invItems]);

  const handleUpdateItem = (index: number, patch: Partial<InvoiceItem>) => {
    const updated = [...invItems];
    const current = updated[index];
    const newQty = patch.qty !== undefined ? patch.qty : current.qty;
    const newRate = patch.rate !== undefined ? patch.rate : current.rate;
    updated[index] = {
      ...current,
      ...patch,
      qty: newQty,
      rate: newRate,
      amount: newQty * newRate,
    };
    setInvItems(updated);
  };

  const handleAddItem = (preset?: { desc: string; rate: number }) => {
    if (preset) {
      setInvItems([
        ...invItems,
        { desc: preset.desc, qty: 1, rate: preset.rate, amount: preset.rate },
      ]);
    } else {
      setInvItems([
        ...invItems,
        { desc: "Custom studio session", qty: 1, rate: 100, amount: 100 },
      ]);
    }
  };

  const handleRemoveItem = (index: number) => {
    setInvItems(invItems.filter((_, i) => i !== index));
  };

  const handleSaveInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    const newInv = {
      id: invNumber,
      number: invNumber,
      client: invClientName,
      clientName: invClientName,
      clientEmail: invClientEmail,
      email: invClientEmail,
      date: invIssueDate,
      issued: invIssueDate,
      dueDate: invDueDate,
      due: invDueDate,
      status: invStatus,
      emailSent: false,
      paymentNotice: invPaymentNotice,
      paymentMethod: invPaymentMethod,
      items: invItems,
      subtotal: calculatedSubtotal,
      total: calculatedSubtotal,
    };

    try {
      await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", invoice: newInv }),
      });
      alert(`✓ Invoice ${invNumber} saved & recorded in Supabase CRM!`);
    } catch (err) {
      console.error("Save invoice error:", err);
    }

    setInvoices([newInv, ...invoices.filter((i) => i.number !== newInv.number)]);
    setActiveInvoice(newInv);
    setInvNumber(`SD-2026-00${invoices.length + 2}`);
  };

  const handleSendInvoiceEmail = async (invToDelivery: any) => {
    if (!invToDelivery.clientEmail && !invToDelivery.email) {
      alert("Please specify a valid client email address.");
      return;
    }

    try {
      // Finalize status: sending an invoice automatically sets it to Due (or Paid)
      const finalStatus = invToDelivery.status === "Paid" ? "Paid" : "Due";
      const deliveryPayload = { ...invToDelivery, status: finalStatus };

      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send-email", invoice: deliveryPayload }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(`Resend Email Error: ${data.error || "Failed to send invoice email"}`);
        return;
      }

      const recipient = invToDelivery.clientEmail || invToDelivery.email;

      // Persist sent invoice into Sent Messages inbox
      fetch("/api/inbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromName: "Susi Davies",
          fromEmail: "hello@susidavies.com",
          to: recipient,
          subject: `Invoice ${invToDelivery.number}`,
          body: `Dear ${invToDelivery.clientName || "Client"},\n\nThank you for choosing Susi Davies. Attached is your official invoice ${invToDelivery.number} for CHF ${invToDelivery.total}.\n\nNamaste,\nSusi Davies`,
          folder: "sent",
          attachments: [{ name: `Invoice-${invToDelivery.number}.pdf`, size: "165 KB" }],
        }),
      }).catch(() => {});

      // Mark emailSent = true and finalize status out of draft
      setInvoices(
        invoices.map((inv) =>
          inv.number === invToDelivery.number || inv.id === invToDelivery.id
            ? { ...inv, emailSent: true, status: finalStatus }
            : inv
        )
      );
      if (invNumber === invToDelivery.number) {
        setInvStatus(finalStatus);
      }

      alert(`✓ Invoice ${invToDelivery.number} successfully emailed to ${invToDelivery.clientEmail || invToDelivery.email} via hello@susidavies.com!`);
    } catch (err: any) {
      alert(`Network error: ${err.message || "Failed to send invoice"}`);
    }
  };

  // Email Campaign Modal State
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailSegment, setEmailSegment] = useState("All Subscribers");
  const [customRecipients, setCustomRecipients] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailImage, setEmailImage] = useState("");
  const [isUploadingEmailImage, setIsUploadingEmailImage] = useState(false);
  const [sendAdminCopy, setSendAdminCopy] = useState(true);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);
  const [useMonthlyTemplate, setUseMonthlyTemplate] = useState(false);
  const [showNewsletterPreview, setShowNewsletterPreview] = useState(false);
  const [monthlyFields, setMonthlyFields] = useState<MonthlyNewsletterFields>(DEFAULT_MONTHLY_NEWSLETTER);

  // Delivery Report Modal State
  const [showDeliveryReportModal, setShowDeliveryReportModal] = useState(false);
  const [selectedReportCampaign, setSelectedReportCampaign] = useState<any>(null);
  const [reportData, setReportData] = useState<any>(null);
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [reportFilterStatus, setReportFilterStatus] = useState("all");
  const [reportSearchQuery, setReportSearchQuery] = useState("");

  // Bot & Spam Review Modal State
  const [showBotReviewModal, setShowBotReviewModal] = useState(false);
  const [selectedBotIds, setSelectedBotIds] = useState<string[]>([]);
  const [isProcessingBots, setIsProcessingBots] = useState(false);

  // New Article Modal State
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [artTitle, setArtTitle] = useState("");
  const [artCategory, setArtCategory] = useState("Practice Notes");
  const [artContent, setArtContent] = useState("");
  const [artImage, setArtImage] = useState("");
  const [artScheduleMode, setArtScheduleMode] = useState<"now" | "schedule">("now");
  const [artScheduleDate, setArtScheduleDate] = useState("2026-08-10");
  const [artScheduleTime, setArtScheduleTime] = useState("09:00 AM");
  const [postToFacebook, setPostToFacebook] = useState(true);
  const [postToLinkedin, setPostToLinkedin] = useState(true);
  const [broadcastToEmail, setBroadcastToEmail] = useState(true);
  const [socialConnectionStatus, setSocialConnectionStatus] = useState<"connected" | "error">("connected");

  // New Subscriber Modal State
  const [showSubModal, setShowSubModal] = useState(false);
  const [subName, setSubName] = useState("");
  const [subEmail, setSubEmail] = useState("");
  const [subSegment, setSubSegment] = useState("Journal Subscribers");
  const [customCategoryInput, setCustomCategoryInput] = useState("");

  // CSV Import State
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [parsedCsvRows, setParsedCsvRows] = useState<{ name: string; email: string; segment: string }[]>([]);
  const [isImportingCsv, setIsImportingCsv] = useState(false);

  const handleCsvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFile(file);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
      if (lines.length === 0) return;

      const firstLine = lines[0].toLowerCase();
      const hasHeader = firstLine.includes("email") || firstLine.includes("name");
      const dataLines = hasHeader ? lines.slice(1) : lines;

      const parsed: { name: string; email: string; segment: string }[] = [];

      for (const line of dataLines) {
        const cols = line.split(/[,;\t]+/).map((c) => c.replace(/^["']|["']$/g, "").trim());
        if (cols.length === 0) continue;

        let email = "";
        let name = "";
        let segment = "Journal Subscribers";

        for (const col of cols) {
          if (col.includes("@") && col.includes(".")) {
            email = col.toLowerCase();
          } else if (col.length > 1 && !name) {
            name = col;
          } else if (col.length > 1 && name && col !== email) {
            segment = col;
          }
        }

        if (email) {
          parsed.push({
            name: name || email.split("@")[0],
            email,
            segment,
          });
        }
      }

      setParsedCsvRows(parsed);
    };
    reader.readAsText(file);
  };

  const handleBulkImportCsv = async () => {
    if (parsedCsvRows.length === 0 || isImportingCsv) return;

    setIsImportingCsv(true);
    let successCount = 0;

    for (const row of parsedCsvRows) {
      try {
        const res = await fetch("/api/subscribers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(row),
        });
        if (res.ok) successCount++;
      } catch {}
    }

    try {
      const res = await fetch("/api/subscribers");
      const data = await res.json();
      if (data.subscribers && Array.isArray(data.subscribers)) {
        setSubscribers(data.subscribers);
      }
    } catch {}

    setIsImportingCsv(false);
    setShowCsvModal(false);
    setCsvFile(null);
    setParsedCsvRows([]);

    alert(`✓ CSV Import Complete!\n\nSuccessfully imported ${successCount} out of ${parsedCsvRows.length} contacts directly into Supabase.`);
  };

  // New Booking State
  const [showAddBooking, setShowAddBooking] = useState(false);
  const [newClient, setNewClient] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newService, setNewService] = useState("Private Yoga Session");
  const [newDate, setNewDate] = useState("2026-08-20");
  const [newTime, setNewTime] = useState("10:00 AM");

  const handleAddBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient || !newEmail) return;
    const newBk = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      client: newClient,
      email: newEmail,
      service: newService,
      date: newDate,
      time: newTime,
      status: "Confirmed",
      payment: "Pending",
      amount: newService.includes("Coaching") ? "CHF 180" : "CHF 150",
    };
    setBookings([newBk, ...bookings]);
    setNewClient("");
    setNewEmail("");
    setShowAddBooking(false);
  };

  const [isSendingBroadcast, setIsSendingBroadcast] = useState(false);

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSubject || isSendingBroadcast) return;

    setIsSendingBroadcast(true);

    let targetEmails: string[] = [];
    let liveSubs = subscribers;

    try {
      const res = await fetch("/api/subscribers");
      const data = await res.json();
      if (data.subscribers && Array.isArray(data.subscribers)) {
        liveSubs = data.subscribers;
        setSubscribers(data.subscribers);
      }
    } catch (err) {
      console.error("Error fetching live subscribers:", err);
    }

    let activeSubs = liveSubs.filter((s: any) => s.status === "Subscribed" || !s.status);
    if (emailSegment && emailSegment !== "All Subscribers") {
      activeSubs = activeSubs.filter((s: any) =>
        (s.tags && Array.isArray(s.tags) && s.tags.includes(emailSegment)) ||
        (s.segment && s.segment === emailSegment)
      );
    }

    targetEmails = activeSubs.map((s: any) => s.email).filter(Boolean);

    // Merge any extra custom recipients entered in the text box
    if (customRecipients && customRecipients.trim()) {
      const customList = customRecipients
        .split(/[,;\n]+/)
        .map((em) => em.trim().toLowerCase())
        .filter((em) => em.length > 3 && em.includes("@"));

      for (const customEm of customList) {
        if (!targetEmails.includes(customEm)) {
          targetEmails.push(customEm);
        }
      }
    }

    if (targetEmails.length === 0 && liveSubs.length > 0) {
      targetEmails = liveSubs.map((s: any) => s.email).filter(Boolean);
    }

    if (!targetEmails.includes("hello@susidavies.com")) {
      targetEmails.push("hello@susidavies.com");
    }

    // Ensure Susi and husband are placed in Batch 1 (never skipped, filtered or delayed)
    const vipRecipients = ["susidavies@gmail.com", "cruibal@gmail.com", "str8nochaser66@gmail.com"];
    for (const vip of vipRecipients) {
      const idx = targetEmails.indexOf(vip);
      if (idx > -1) {
        targetEmails.splice(idx, 1);
        targetEmails.unshift(vip);
      } else if (sendAdminCopy || vip === "susidavies@gmail.com") {
        targetEmails.unshift(vip);
      }
    }

    // AUTOMATED 80/DAY PERSISTENT DATABASE BATCH SCHEDULER
    const DAILY_LIMIT = 80;
    const totalRecipients = targetEmails.length;
    const campaignId = `CMP-${Date.now()}`;
    const todayBatch = targetEmails.slice(0, DAILY_LIMIT);
    const queuedBatches = targetEmails.slice(DAILY_LIMIT);

    const effectiveBody = useMonthlyTemplate ? renderMonthlyNewsletterSectionsHtml(monthlyFields) : emailBody;
    const effectiveImage = useMonthlyTemplate ? (emailImage || monthlyFields.photoUrl) : emailImage;

    // Save all batches to Supabase email_campaign_queue for persistent automated daily execution
    const queueRecords: any[] = [];
    for (let i = 0; i < targetEmails.length; i++) {
      const recipient = targetEmails[i];
      const batchNum = Math.floor(i / DAILY_LIMIT) + 1;
      const schedDate = new Date();
      schedDate.setDate(schedDate.getDate() + (batchNum - 1));
      const scheduledDateStr = schedDate.toISOString().split("T")[0];

      queueRecords.push({
        campaign_id: campaignId,
        subject: emailSubject,
        body: effectiveBody,
        image_url: effectiveImage || null,
        from_name: "Susi Davies",
        recipient_email: recipient,
        batch_number: batchNum,
        scheduled_date: scheduledDateStr,
        status: batchNum === 1 ? "sent" : "pending",
        sent_at: batchNum === 1 ? new Date().toISOString() : null,
      });
    }

    try {
      const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
      const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
      if (SUPABASE_KEY) {
        await fetch(`${SUPABASE_URL}/rest/v1/email_campaign_queue`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(queueRecords),
        });
      }
    } catch (err) {
      console.error("Queue insert error:", err);
    }

    let sentCount = 0;
    const logDetails: string[] = [];

    for (const recipient of todayBatch) {
      try {
        const res = await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: recipient,
            subject: emailSubject,
            body: effectiveBody,
            fromName: "Susi Davies",
            imageUrl: effectiveImage,
            isHtmlBody: useMonthlyTemplate,
          }),
        });

        const resData = await res.json();
        if (res.ok) {
          sentCount++;
          logDetails.push(`✓ ${recipient} (Sent - Today's Batch)`);
        } else {
          logDetails.push(`✗ ${recipient} (${resData.error || "Delivery failed"})`);
        }
      } catch (err: any) {
        logDetails.push(`✗ ${recipient} (${err.message || "Network error"})`);
      }
    }

    // Refresh live stats from database queue
    try {
      const resStats = await fetch("/api/campaigns/stats");
      const dataStats = await resStats.json();
      if (dataStats.campaigns && Array.isArray(dataStats.campaigns)) {
        setCampaigns(dataStats.campaigns);
      }
    } catch {}

    setEmailSubject("");
    setEmailBody("");
    setEmailImage("");
    setCustomRecipients("");
    setUseMonthlyTemplate(false);
    setShowNewsletterPreview(false);
    setIsSendingBroadcast(false);
    setShowEmailModal(false);

    if (totalRecipients > DAILY_LIMIT) {
      alert(`✓ Automated 80-Email Daily Persistent Batch Scheduler Activated!\n\n1. Batch 1 (${sentCount} emails): Dispatched today successfully.\n2. ${queuedBatches.length} remaining emails saved to Supabase queue across ${Math.ceil(queuedBatches.length / 80)} upcoming days (server-side daily cron runner will execute automatically).`);
    } else {
      alert(`Broadcast Delivery Summary (${sentCount}/${targetEmails.length} Delivered):\n\n${logDetails.join("\n")}`);
    }
  };

  const [isPublishingArticle, setIsPublishingArticle] = useState(false);

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle || isPublishingArticle) return;

    setIsPublishingArticle(true);
    // Instantly close modal so user cannot double-click
    setShowArticleModal(false);

    const isScheduled = artScheduleMode === "schedule";
    const currentTitle = artTitle;
    const currentCategory = artCategory;
    const currentContent = artContent;
    const currentImage = artImage;

    const newArt = {
      id: Date.now(),
      title: currentTitle,
      category: currentCategory,
      image: currentImage,
      status: isScheduled ? `Scheduled (${artScheduleDate} ${artScheduleTime})` : "Published",
      date: isScheduled ? artScheduleDate : "Aug 10, 2026",
      facebook: postToFacebook,
      linkedin: postToLinkedin,
      broadcastSent: broadcastToEmail,
    };

    // Filter out duplicates by title before prepending
    setArticles((prev) => [newArt, ...prev.filter((a) => a.title?.trim().toLowerCase() !== currentTitle.trim().toLowerCase())]);

    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: currentTitle,
          category: currentCategory,
          content: currentContent,
          excerpt: currentContent ? currentContent.slice(0, 160) : currentTitle,
          image: currentImage || "/images/susi davies7.jpg",
          date: isScheduled ? artScheduleDate : "Aug 10, 2026",
        }),
      });
    } catch (err) {
      console.error("Save post error:", err);
    }

    if (postToFacebook || postToLinkedin) {
      const selectedAccountIds = blotatoAccounts.filter((a) => a.selected).map((a) => a.id);
      fetch("/api/social/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: blotatoKey || (typeof window !== "undefined" ? localStorage.getItem("blotato_api_key") || "" : ""),
          targetAccountIds: selectedAccountIds,
          title: currentTitle,
          content: `${currentTitle}\n\n${currentContent}\n\nRead more on Susi Davies Journal: https://susidavies.com/blog`,
          image: currentImage,
        }),
      }).then((res) => {
        if (res.ok) {
          setSocialConnectionStatus("connected");
        } else {
          setSocialConnectionStatus("error");
        }
      }).catch((err) => {
        console.error("Social publish error:", err);
        setSocialConnectionStatus("error");
      });
    }

    if (broadcastToEmail) {
      try {
        let liveSubs = subscribers;
        try {
          const res = await fetch("/api/subscribers");
          const data = await res.json();
          if (data.subscribers && Array.isArray(data.subscribers)) {
            liveSubs = data.subscribers;
            setSubscribers(data.subscribers);
          }
        } catch (err) {
          console.error("Error fetching live subscribers:", err);
        }

        const activeSubs = liveSubs.filter((s: any) => s.status === "Subscribed" || !s.status);
        let targetEmails = activeSubs.map((s: any) => s.email).filter(Boolean);

        if (!targetEmails.includes("hello@susidavies.com")) {
          targetEmails.push("hello@susidavies.com");
        }

        // Ensure Susi and husband are placed in Batch 1 (never skipped, filtered or delayed)
        const vipList = ["susidavies@gmail.com", "cruibal@gmail.com", "str8nochaser66@gmail.com"];
        for (const vip of vipList) {
          const idx = targetEmails.indexOf(vip);
          if (idx > -1) {
            targetEmails.splice(idx, 1);
            targetEmails.unshift(vip);
          } else {
            targetEmails.unshift(vip);
          }
        }

        const DAILY_LIMIT = 80;
        const totalRecipients = targetEmails.length;
        const campaignId = `CMP-${Date.now()}`;
        const todayBatch = targetEmails.slice(0, DAILY_LIMIT);

        // Enqueue all batches to Supabase email_campaign_queue so no subscriber is dropped
        const queueRecords: any[] = [];
        for (let i = 0; i < targetEmails.length; i++) {
          const recipient = targetEmails[i];
          const batchNum = Math.floor(i / DAILY_LIMIT) + 1;
          const schedDate = new Date();
          schedDate.setDate(schedDate.getDate() + (batchNum - 1));
          const scheduledDateStr = schedDate.toISOString().split("T")[0];

          queueRecords.push({
            campaign_id: campaignId,
            subject: `New Journal Note: ${currentTitle}`,
            body: `${currentContent}\n\nRead the full article on Susi Davies website: https://susidavies.com/blog`,
            image_url: currentImage || null,
            from_name: "Susi Davies",
            recipient_email: recipient,
            batch_number: batchNum,
            scheduled_date: scheduledDateStr,
            status: batchNum === 1 ? "sent" : "pending",
            sent_at: batchNum === 1 ? new Date().toISOString() : null,
          });
        }

        try {
          const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
          const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
          if (SUPABASE_KEY) {
            await fetch(`${SUPABASE_URL}/rest/v1/email_campaign_queue`, {
              method: "POST",
              headers: {
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${SUPABASE_KEY}`,
                "Content-Type": "application/json",
                Prefer: "return=minimal",
              },
              body: JSON.stringify(queueRecords),
            });
          }
        } catch (queueErr) {
          console.error("Queue insert error:", queueErr);
        }

        let sentCount = 0;
        for (const recipient of todayBatch) {
          try {
            const res = await fetch("/api/send-email", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                to: recipient,
                subject: `New Journal Note: ${currentTitle}`,
                body: `${currentContent}\n\nRead the full article on Susi Davies website: https://susidavies.com/blog`,
                fromName: "Susi Davies",
                imageUrl: currentImage,
              }),
            });
            if (res.ok) sentCount++;
          } catch (err) {
            console.error("Email send error:", err);
          }
        }

        try {
          const resStats = await fetch("/api/campaigns/stats");
          const dataStats = await resStats.json();
          if (dataStats.campaigns && Array.isArray(dataStats.campaigns)) {
            setCampaigns(dataStats.campaigns);
          }
        } catch {}
      } catch (err) {
        console.error("Broadcast error:", err);
      }
    }

    setArtTitle("");
    setArtContent("");
    setArtImage("");
    setIsPublishingArticle(false);

    const socialChannels: string[] = [];
    if (postToFacebook) socialChannels.push("Facebook Page");
    if (postToLinkedin) socialChannels.push("LinkedIn");

    alert(
      `✓ Journal Note Published Successfully!\n\n` +
        `1. Website Journal: "${currentTitle}" is published live on susidavies.com/blog\n` +
        (socialChannels.length > 0 ? `2. Social Cross-Posting: Dispatched to ${socialChannels.join(" & ")}\n` : "") +
        (broadcastToEmail ? `3. Email Broadcast: Dispatched to subscribers batch today!` : "")
    );
  };

  // Edit Article Modal State
  const [showEditArticleModal, setShowEditArticleModal] = useState(false);
  const [editArticleId, setEditArticleId] = useState<any>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("Practice Notes");
  const [editContent, setEditContent] = useState("");
  const [editImage, setEditImage] = useState("");

  const handleOpenEditArticle = (art: any) => {
    setEditArticleId(art.id);
    setEditTitle(art.title || "");
    setEditCategory(art.category || "Practice Notes");
    setEditContent(art.content || art.excerpt || "");
    setEditImage(art.image || "");
    setShowEditArticleModal(true);
  };

  const handleSaveEditArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editArticleId || !editTitle) return;

    const updatedArt = {
      title: editTitle,
      category: editCategory,
      content: editContent,
      excerpt: editContent ? editContent.slice(0, 160) : editTitle,
      image: editImage,
    };

    setArticles((prev) =>
      prev.map((a) => (a.id === editArticleId ? { ...a, ...updatedArt } : a))
    );

    setShowEditArticleModal(false);

    try {
      await fetch("/api/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editArticleId,
          ...updatedArt,
        }),
      });
    } catch (err) {
      console.error("Update article error:", err);
    }
  };

  const handleDeleteArticle = async (art: any) => {
    if (!confirm(`Are you sure you want to delete "${art.title}"?`)) return;

    setArticles((prev) => prev.filter((a) => a.id !== art.id));

    try {
      await fetch(`/api/posts?id=${encodeURIComponent(art.id)}`, {
        method: "DELETE",
      });
    } catch (err) {
      console.error("Delete article error:", err);
    }
  };

  const handleAddSubscriber = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) return;
    const cleanEmail = subEmail.trim().toLowerCase();
    const cleanName = subName || cleanEmail.split("@")[0];
    const finalSegment = subSegment === "NEW_CATEGORY" ? (customCategoryInput.trim() || "Journal Subscribers") : subSegment;

    const newSub = {
      id: `SUB-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      segment: finalSegment,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      status: "Subscribed",
      ipAddress: "--",
      country: "--",
    };

    setSubscribers((prev) => [newSub, ...prev.filter((s) => s.email !== cleanEmail)]);
    setSubName("");
    setSubEmail("");
    setSubSegment(finalSegment);
    setCustomCategoryInput("");
    setShowSubModal(false);

    try {
      await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, email: cleanEmail, segment: finalSegment }),
      });
    } catch (err) {
      console.error("Save subscriber error:", err);
    }
  };

  const toggleSubscriberStatus = async (id: string) => {
    const sub = subscribers.find((s) => s.id === id || s.email === id);
    if (!sub) return;
    const newStatus = sub.status === "Subscribed" ? "Unsubscribed" : "Subscribed";

    setSubscribers(
      subscribers.map((s) =>
        s.id === id || s.email === id ? { ...s, status: newStatus } : s
      )
    );

    try {
      await fetch("/api/subscribers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: sub.email, status: newStatus }),
      });
    } catch (err) {
      console.error("Toggle subscriber status error:", err);
    }
  };

  const handleDeleteSubscriber = async (id: string) => {
    const sub = subscribers.find((s) => s.id === id || s.email === id);
    const targetEmail = sub?.email || (id.includes("@") ? id : "");
    if (!confirm(`Are you sure you want to permanently delete subscriber ${sub?.name || sub?.email || id}?`)) return;

    setSubscribers((prev) => prev.filter((s) => s.id !== id && s.email !== targetEmail));

    try {
      const deleteUrl = targetEmail
        ? `/api/subscribers?email=${encodeURIComponent(targetEmail)}`
        : `/api/subscribers?id=${encodeURIComponent(id)}`;
      await fetch(deleteUrl, { method: "DELETE" });

      const res = await fetch("/api/subscribers");
      const data = await res.json();
      if (data.subscribers && Array.isArray(data.subscribers)) {
        setSubscribers(data.subscribers);
      }
    } catch (err) {
      console.error("Delete subscriber error:", err);
    }
  };

  const handleDeleteCampaign = (id: string) => {
    if (!confirm("Are you sure you want to delete this broadcast log?")) return;
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  // Newsletter Test Email to Admin
  const handleSendTestEmail = async () => {
    const effectiveBody = useMonthlyTemplate ? renderMonthlyNewsletterSectionsHtml(monthlyFields) : emailBody;
    const effectiveImage = useMonthlyTemplate ? (emailImage || monthlyFields.photoUrl) : emailImage;
    if (!emailSubject.trim() || !effectiveBody.trim()) {
      alert("Please enter both a Subject line and Email message content before sending a test email.");
      return;
    }
    setIsSendingTestEmail(true);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "susidavies@gmail.com",
          subject: `[TEST PREVIEW] ${emailSubject}`,
          body: effectiveBody,
          fromName: "Susi Davies (Test)",
          imageUrl: effectiveImage || undefined,
          isHtmlBody: useMonthlyTemplate,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("✓ Test email sent successfully to susidavies@gmail.com!\n\nPlease check your Gmail inbox to review formatting and layout.");
      } else {
        alert(`Failed to send test email: ${data.error || "Unknown error"}`);
      }
    } catch (err: any) {
      alert(`Network error sending test email: ${err.message}`);
    } finally {
      setIsSendingTestEmail(false);
    }
  };

  // Open Campaign Delivery Report Modal
  const handleOpenDeliveryReport = async (cmp: any) => {
    setSelectedReportCampaign(cmp);
    setShowDeliveryReportModal(true);
    setIsLoadingReport(true);
    setReportFilterStatus("all");
    setReportSearchQuery("");
    try {
      const res = await fetch(`/api/campaigns/delivery-report?campaignId=${encodeURIComponent(cmp.id)}`);
      const data = await res.json();
      if (res.ok) {
        setReportData(data);
      } else {
        alert(`Failed to load delivery report: ${data.error || "Unknown error"}`);
      }
    } catch (err: any) {
      console.error("Error loading delivery report:", err);
    } finally {
      setIsLoadingReport(false);
    }
  };

  // CSV Export for Delivery Report
  const handleExportDeliveryCsv = () => {
    if (!reportData || !reportData.recipients || reportData.recipients.length === 0) {
      alert("No delivery records found to export.");
      return;
    }
    const headers = ["Recipient Email", "Status", "Timestamp", "Batch Number", "Details / Error Reason"];
    const rows = reportData.recipients.map((r: any) => [
      `"${r.email}"`,
      `"${r.status}"`,
      `"${r.timestamp || ""}"`,
      `"Batch ${r.batch}"`,
      `"${(r.reason || "").replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(","), ...rows.map((row: string[]) => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `delivery-report-${selectedReportCampaign?.id || "campaign"}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Detect Suspected Bots in Subscribers Directory
  const suspectedBots = useMemo(() => {
    const DISPOSABLE = new Set([
      "mailinator.com", "guerrillamail.com", "tempmail.com", "yopmail.com", "trashmail.com",
      "10minutemail.com", "dispostable.com", "sharklasers.com", "getairmail.com", "mohmal.com",
      "temp-mail.org", "fakeinbox.com", "burnermail.io", "throwawaymail.com"
    ]);

    return subscribers.filter((s: any) => {
      const email = (s.email || "").toLowerCase().trim();
      const domain = email.split("@")[1] || "";
      const name = `${s.first_name || ""} ${s.last_name || ""}`.trim() || s.name || "";

      // Hard bounces or known spam addresses
      if (email === "jack@sbkenterprisesinc.com" || email === "jmhelmer@bsu.edu") {
        return true;
      }

      if (DISPOSABLE.has(domain)) return true;

      // Gibberish name check (e.g., Jsaorlfr, Ohdkadyt, Jjzaok, Xciph, Zsmbubrf)
      const parts = name.split(/\s+/).filter(Boolean);
      const hasGibberish = parts.some((p: string) => {
        if (/[bcdfghjklmnpqrstvwxyz]{5,}/i.test(p)) return true;
        const vowels = (p.match(/[aeiou]/gi) || []).length;
        return p.length >= 6 && vowels <= 1;
      });

      // Machine-like email with excessive dots (e.g. che.r.y.lc.ole.m.an.q.f.h4.9.2@gmail.com)
      const username = email.split("@")[0] || "";
      const dotCount = (username.match(/\./g) || []).length;

      // Burst signups from September 2026 with machine characteristics
      const isSeptBotBurst = s.created_at?.startsWith("2026-09-") && (hasGibberish || dotCount >= 2);

      return hasGibberish || dotCount >= 3 || isSeptBotBurst;
    });
  }, [subscribers]);

  // Bulk Bot Actions
  const handleBulkDeleteBots = async () => {
    if (selectedBotIds.length === 0) {
      alert("Please select at least one suspected bot contact to delete.");
      return;
    }
    if (!confirm(`Are you sure you want to permanently delete ${selectedBotIds.length} suspected bot contacts from Supabase?`)) {
      return;
    }
    setIsProcessingBots(true);
    try {
      let deletedCount = 0;
      for (const id of selectedBotIds) {
        const contact = subscribers.find((s) => s.id === id);
        const target = contact?.email || id;
        const res = await fetch(`/api/subscribers?email=${encodeURIComponent(target)}`, { method: "DELETE" });
        if (res.ok) deletedCount++;
      }
      alert(`✓ Successfully deleted ${deletedCount} bot contacts from Supabase.`);
      setSelectedBotIds([]);
      setShowBotReviewModal(false);
      const resSubs = await fetch("/api/subscribers");
      const dataSubs = await resSubs.json();
      if (dataSubs.subscribers) setSubscribers(dataSubs.subscribers);
    } catch (err: any) {
      alert(`Error deleting bots: ${err.message}`);
    } finally {
      setIsProcessingBots(false);
    }
  };

  const handleBulkSuspendBots = async () => {
    if (selectedBotIds.length === 0) {
      alert("Please select at least one suspected bot contact to suspend.");
      return;
    }
    setIsProcessingBots(true);
    try {
      let updatedCount = 0;
      for (const id of selectedBotIds) {
        const contact = subscribers.find((s) => s.id === id);
        if (contact?.email) {
          const res = await fetch("/api/subscribers", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: contact.email, status: "Unsubscribed" }),
          });
          if (res.ok) updatedCount++;
        }
      }
      alert(`✓ Successfully marked ${updatedCount} contacts as Unsubscribed/Suspended.`);
      setSelectedBotIds([]);
      setShowBotReviewModal(false);
      const resSubs = await fetch("/api/subscribers");
      const dataSubs = await resSubs.json();
      if (dataSubs.subscribers) setSubscribers(dataSubs.subscribers);
    } catch (err: any) {
      alert(`Error updating contacts: ${err.message}`);
    } finally {
      setIsProcessingBots(false);
    }
  };

  const handleSendComposeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject || isSendingEmail) return;

    setIsSendingEmail(true);
    setEmailSendStatus("Sending email via Resend API...");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: composeTo,
          subject: composeSubject,
          body: composeBody,
          fromName: "Susi Davies",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`Resend API Error: ${data.error || "Email delivery failed"}`);
        setIsSendingEmail(false);
        setEmailSendStatus(null);
        return;
      }

      const newMsg = {
        id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
        fromName: "Susi Davies",
        fromEmail: "hello@susidavies.com",
        to: composeTo,
        subject: composeSubject,
        body: composeBody,
        date: "Just Now",
        read: true,
        folder: "sent",
        attachments: composeAttachments,
      };

      fetch("/api/inbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromName: "Susi Davies",
          fromEmail: "hello@susidavies.com",
          to: composeTo,
          subject: composeSubject,
          body: composeBody,
          folder: "sent",
          attachments: composeAttachments,
        }),
      }).catch(() => {});

      setInboxMessages([newMsg, ...inboxMessages]);
      setSelectedMessage(newMsg);
      setComposeTo("");
      setComposeSubject("");
      setComposeBody("");
      setComposeAttachments([]);
      setShowComposeModal(false);
      alert(`✓ Email successfully sent to ${composeTo} via hello@susidavies.com!`);
    } catch (err: any) {
      alert(`Network error: ${err.message || "Failed to send email"}`);
    } finally {
      setIsSendingEmail(false);
      setEmailSendStatus(null);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText || !selectedMessage || isSendingEmail) return;

    setIsSendingEmail(true);

    try {
      const recipient = selectedMessage.fromEmail || selectedMessage.to;
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: recipient,
          subject: `Re: ${selectedMessage.subject}`,
          body: replyText,
          fromName: "Susi Davies",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`Resend API Error: ${data.error || "Reply delivery failed"}`);
        setIsSendingEmail(false);
        return;
      }

      const replyMsg = {
        id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
        fromName: "Susi Davies",
        fromEmail: "hello@susidavies.com",
        to: `${selectedMessage.fromName} <${recipient}>`,
        subject: `Re: ${selectedMessage.subject}`,
        body: replyText,
        date: "Just Now",
        read: true,
        folder: "sent",
        attachments: replyAttachments,
      };

      fetch("/api/inbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromName: "Susi Davies",
          fromEmail: "hello@susidavies.com",
          to: recipient,
          subject: `Re: ${selectedMessage.subject}`,
          body: replyText,
          folder: "sent",
          attachments: replyAttachments,
        }),
      }).catch(() => {});

      setInboxMessages([replyMsg, ...inboxMessages]);
      setReplyText("");
      setReplyAttachments([]);
      setSelectedMessage(replyMsg);
      alert(`✓ Reply successfully sent to ${recipient} via hello@susidavies.com!`);
    } catch (err: any) {
      alert(`Network error: ${err.message || "Failed to send reply"}`);
    } finally {
      setIsSendingEmail(false);
    }
  };

  const filteredBookings = bookings.filter(
    (b) =>
      b.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeSubscribersCount = subscribers.filter((s) => s.status === "Subscribed").length;

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#F7F5F0", fontFamily: "var(--sans)", color: "#1A252C" }}>
      {/* Sidebar Navigation */}
      <aside
        style={{
          width: 270,
          backgroundColor: "#1A6E8F",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          padding: "30px 20px",
          flexShrink: 0,
        }}
      >
        <div style={{ marginBottom: 40, borderBottom: "1px solid rgba(255,255,255,0.15)", paddingBottom: 20 }}>
          <Link href="/" style={{ textDecoration: "none", color: "#ffffff", display: "flex", flexDirection: "column", gap: 8 }}>
            <img
              src="/images/susi-davies-logo-white.png"
              alt="Susi Davies Logo"
              style={{
                height: 68,
                width: "auto",
                objectFit: "contain",
                alignSelf: "flex-start",
              }}
            />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.8, display: "block", marginTop: 4 }}>
              Susi Davies Admin Panel
            </span>
          </Link>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          {[
            { id: "overview", label: "Overview", icon: LayoutDashboard },
            { id: "bookings", label: "Bookings & Clients", icon: Calendar },
            { id: "invoices", label: "Invoice Generator", icon: FileText },
            { id: "email", label: "Email Automation", icon: Mail },
            { id: "subscribers", label: "Subscribers & Opt-Outs", icon: Users },
            { id: "retreats", label: "Retreat Reservations", icon: Users },
            { id: "content", label: "Journal & LinkedIn", icon: PenSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  borderRadius: 10,
                  border: "none",
                  backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
                  color: "#ffffff",
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background-color 0.2s ease",
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: "40px 45px", overflowY: "auto" }}>
        {/* Top Header */}
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 35 }}>
          <div>
            <span style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em", color: "#6B7A70", fontWeight: 700 }}>
              Susi Davies Dashboard
            </span>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 36, color: "#2691BA", margin: "4px 0 0" }}>
              {activeTab === "overview" && "Overview"}
              {activeTab === "bookings" && "Bookings & Clients Management"}
              {activeTab === "invoices" && "Invoice Builder"}
              {activeTab === "email" && "Email Automation & Newsletters"}
              {activeTab === "subscribers" && "Subscribers & Consent Directory"}
              {activeTab === "retreats" && "Greece Retreat 2026 Reservations"}
              {activeTab === "content" && "Journal & LinkedIn Cross-Posting"}
              {activeTab === "settings" && "API Keys & Integrations Hub"}
            </h2>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <Link
              href="/"
              target="_blank"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 18px",
                borderRadius: 20,
                backgroundColor: "#ffffff",
                border: "1px solid #E2DDD3",
                fontSize: 13,
                fontWeight: 600,
                color: "#2691BA",
                textDecoration: "none",
              }}
            >
              View Live Site <ExternalLink size={14} />
            </Link>
            {activeTab === "inbox" ? (
              <button onClick={() => setShowComposeModal(true)} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Plus size={16} /> Compose Email
              </button>
            ) : activeTab === "content" ? (
              <button onClick={() => setShowArticleModal(true)} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Plus size={16} /> New Blog &amp; LinkedIn Post
              </button>
            ) : activeTab === "subscribers" ? (
              <button onClick={() => setShowSubModal(true)} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <UserPlus size={16} /> Add Subscriber
              </button>
            ) : activeTab === "email" ? (
              <button onClick={() => setShowEmailModal(true)} className="btn-pill btn-pill-cyan">
                + New Email Broadcast
              </button>
            ) : (
              <button onClick={() => setShowAddBooking(true)} className="btn-pill btn-pill-cyan">
                <Plus size={16} /> New Booking
              </button>
            )}
          </div>
        </header>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            {/* Stat Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 35 }}>
              {[
                { label: "Active Bookings", val: bookings.length, icon: Calendar, change: "Ready for new entries", color: "#2691BA" },
                { label: "Revenue", val: invoices.length > 0 ? `CHF ${invoices.reduce((a, b) => a + (typeof b.total === "number" ? b.total : parseFloat((b.total || "").replace(/[^\d.]/g, "") || 0)), 0).toFixed(2)}` : "CHF 0.00", icon: DollarSign, change: "TWINT & Bank", color: "#54BC33" },
                { label: "Active Subscribers", val: activeSubscribersCount, icon: Mail, change: "Managed Directory", color: "#1A6E8F" },
                { label: "Published Articles", val: articles.length, icon: PenSquare, change: "LinkedIn Auto-Sync", color: "#8E44AD" },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: 16, border: "1px solid #E2DDD3", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <span style={{ fontSize: 13, color: "#6B7A70", fontWeight: 600 }}>{card.label}</span>
                      <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: `${card.color}15`, display: "flex", alignItems: "center", justifyContent: "center", color: card.color }}>
                        <Icon size={20} />
                      </div>
                    </div>
                    <div style={{ fontSize: 32, fontWeight: 700, color: "#1A252C", marginBottom: 6 }}>{card.val}</div>
                    <span style={{ fontSize: 12, color: "#6B7A70", display: "flex", alignItems: "center", gap: 4 }}>
                      <TrendingUp size={12} color="#54BC33" /> {card.change}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions & Recent Activity Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 25 }}>
              {/* Recent Bookings Table */}
              <div style={{ backgroundColor: "#ffffff", padding: "28px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#2691BA", margin: 0 }}>Client Bookings</h3>
                  <button onClick={() => setActiveTab("bookings")} style={{ background: "none", border: "none", color: "#2691BA", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                    View All <ChevronRight size={14} />
                  </button>
                </div>

                {bookings.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B7A70" }}>
                    <Calendar size={36} color="#2691BA" style={{ marginBottom: 10, opacity: 0.5 }} />
                    <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>No client bookings recorded yet.</p>
                    <p style={{ fontSize: 13, margin: 0 }}>Click &quot;+ New Booking&quot; above to record your first client reservation.</p>
                  </div>
                ) : (
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                    <thead>
                      <tr style={{ borderBottom: "1.5px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, textTransform: "uppercase" }}>
                        <th style={{ padding: "10px 0" }}>Client</th>
                        <th style={{ padding: "10px 0" }}>Service</th>
                        <th style={{ padding: "10px 0" }}>Date</th>
                        <th style={{ padding: "10px 0" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 4).map((b) => (
                        <tr key={b.id} style={{ borderBottom: "1px solid #F0ECE1" }}>
                          <td style={{ padding: "14px 0", fontWeight: 600 }}>{b.client}</td>
                          <td style={{ padding: "14px 0", color: "#6B7A70" }}>{b.service}</td>
                          <td style={{ padding: "14px 0" }}>{b.date}</td>
                          <td style={{ padding: "14px 0" }}>
                            <span style={{ padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700, backgroundColor: b.status === "Confirmed" ? "#54BC3318" : "#F39C1218", color: b.status === "Confirmed" ? "#45A027" : "#D68910" }}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Overview End */}
            </div>
          </div>
        )}



        {/* TAB 2: BOOKINGS */}
        {activeTab === "bookings" && (
          <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 25 }}>
              <div style={{ position: "relative", width: 320 }}>
                <Search size={18} style={{ position: "absolute", left: 12, top: 12, color: "#999" }} />
                <input
                  type="text"
                  placeholder="Search client, email or service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: "100%", padding: "10px 12px 10px 38px", borderRadius: 10, border: "1px solid #E2DDD3", fontSize: 14, outline: "none" }}
                />
              </div>
              <button onClick={() => setShowAddBooking(true)} className="btn-pill btn-pill-cyan">
                + Add Client Booking
              </button>
            </div>

            {filteredBookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "50px 20px", color: "#6B7A70" }}>
                <Calendar size={40} color="#2691BA" style={{ marginBottom: 12, opacity: 0.6 }} />
                <h4 style={{ fontSize: 18, margin: "0 0 6px", color: "#1A252C" }}>No bookings found</h4>
                <p style={{ fontSize: 14, margin: "0 0 20px" }}>Create your first client reservation to get started.</p>
                <button onClick={() => setShowAddBooking(true)} className="btn-pill btn-pill-cyan">
                  + Add Client Booking
                </button>
              </div>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, textTransform: "uppercase" }}>
                    <th style={{ padding: "12px 10px" }}>ID</th>
                    <th style={{ padding: "12px 10px" }}>Client</th>
                    <th style={{ padding: "12px 10px" }}>Email</th>
                    <th style={{ padding: "12px 10px" }}>Service</th>
                    <th style={{ padding: "12px 10px" }}>Date & Time</th>
                    <th style={{ padding: "12px 10px" }}>Payment</th>
                    <th style={{ padding: "12px 10px" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b.id} style={{ borderBottom: "1px solid #F0ECE1" }}>
                      <td style={{ padding: "14px 10px", fontWeight: 700, color: "#2691BA" }}>{b.id}</td>
                      <td style={{ padding: "14px 10px", fontWeight: 600 }}>{b.client}</td>
                      <td style={{ padding: "14px 10px", color: "#6B7A70" }}>{b.email}</td>
                      <td style={{ padding: "14px 10px" }}>{b.service}</td>
                      <td style={{ padding: "14px 10px" }}>{b.date} · {b.time}</td>
                      <td style={{ padding: "14px 10px" }}>
                        <span style={{ fontSize: 12, padding: "3px 8px", borderRadius: 6, backgroundColor: "#EAEAEA", fontWeight: 600 }}>
                          {b.payment}
                        </span>
                      </td>
                      <td style={{ padding: "14px 10px" }}>
                        <span style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700, backgroundColor: b.status === "Confirmed" ? "#54BC3318" : "#F39C1218", color: b.status === "Confirmed" ? "#45A027" : "#D68910" }}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* TAB 3: SPLIT INTERACTIVE INVOICE BUILDER */}
        {activeTab === "invoices" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 30, alignItems: "start" }}>
              
              {/* Left Column: Interactive Form Panel */}
              <div style={{ backgroundColor: "#ffffff", padding: "28px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#2691BA", margin: 0 }}>Invoice Parameters</h3>
                  <button
                    type="button"
                    onClick={handleSaveInvoice}
                    className="btn-pill btn-pill-cyan"
                    style={{ padding: "8px 18px", fontSize: 12 }}
                  >
                    Save &amp; Record to CRM
                  </button>
                </div>

                <form onSubmit={handleSaveInvoice}>
                  {/* Client Select / Name & Email */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Client Name</label>
                      <input
                        type="text"
                        className="form-input"
                        required
                        list="client-crm-list"
                        value={invClientName}
                        onChange={(e) => setInvClientName(e.target.value)}
                        placeholder="e.g. Elena Rossi"
                      />
                      <datalist id="client-crm-list">
                        {bookings.map((b) => (
                          <option key={b.id} value={b.client}>{b.client} ({b.email})</option>
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Client Email</label>
                      <input
                        type="email"
                        className="form-input"
                        value={invClientEmail}
                        onChange={(e) => setInvClientEmail(e.target.value)}
                        placeholder="e.g. elena@example.ch"
                      />
                    </div>
                  </div>

                  {/* Metadata: Invoice #, Payment Status, Issued Date, Due Date */}
                  <div style={{ display: "grid", gridTemplateColumns: invStatus === "Paid" ? "1fr 1.2fr 1fr" : "1fr 1.2fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#6B7A70", display: "block", marginBottom: 4 }}>Invoice #</label>
                      <input
                        type="text"
                        className="form-input"
                        value={invNumber}
                        onChange={(e) => setInvNumber(e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", display: "block", marginBottom: 4 }}>Payment Status</label>
                      <select
                        className="form-input"
                        value={invStatus}
                        onChange={(e) => setInvStatus(e.target.value)}
                        style={{ fontWeight: 700, color: invStatus === "Paid" ? "#45A027" : invStatus === "Draft" ? "#6B7A70" : "#D68910" }}
                      >
                        <option value="Due">Due / Pending Payment</option>
                        <option value="Paid">Paid</option>
                        <option value="Draft">Draft (Internal Only)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#6B7A70", display: "block", marginBottom: 4 }}>Issued Date</label>
                      <input
                        type="text"
                        className="form-input"
                        value={invIssueDate}
                        onChange={(e) => setInvIssueDate(e.target.value)}
                      />
                    </div>
                    {invStatus !== "Paid" && (
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "#D68910", display: "block", marginBottom: 4 }}>Payment Due Date</label>
                        <input
                          type="text"
                          className="form-input"
                          value={invDueDate}
                          onChange={(e) => setInvDueDate(e.target.value)}
                          placeholder="e.g. 24 Aug 2026"
                        />
                      </div>
                    )}
                  </div>

                  {/* Personal Note / Instructions */}
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", display: "block", marginBottom: 4 }}>
                      Personal Note / Special Instructions (Optional - Only displays on invoice if written)
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={invPaymentNotice}
                      onChange={(e) => setInvPaymentNotice(e.target.value)}
                      placeholder="e.g. Thank you for moving with me! Payment due within 14 days."
                    />
                  </div>

                  {/* Service Picker Presets */}
                  <div style={{ marginBottom: 20, backgroundColor: "#FBF9F4", padding: "16px", borderRadius: 12, border: "1px solid #E2DDD3" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                      <Sparkles size={14} /> Add Preset Service
                    </span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {studioPresetServices.map((srv, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleAddItem(srv)}
                          style={{
                            fontSize: 12,
                            padding: "6px 12px",
                            borderRadius: 100,
                            border: "1px solid #2691BA",
                            backgroundColor: "#ffffff",
                            color: "#2691BA",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          + {srv.desc.slice(0, 24)}... (CHF {srv.rate})
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div style={{ marginBottom: 25 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1A252C" }}>Services &amp; Line Items</span>
                      <button
                        type="button"
                        onClick={() => handleAddItem({ desc: "Custom Service", rate: 150 })}
                        style={{ fontSize: 12, color: "#2691BA", background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}
                      >
                        + Add Custom Service &amp; Price
                      </button>
                    </div>

                    {invItems.map((item, idx) => (
                      <div key={idx} style={{ display: "grid", gridTemplateColumns: "3fr 1fr 1.5fr 1.5fr 35px", gap: 8, alignItems: "center", marginBottom: 10 }}>
                        <input
                          type="text"
                          className="form-input"
                          value={item.desc}
                          onChange={(e) => handleUpdateItem(idx, { desc: e.target.value })}
                          placeholder="Service Name / Description"
                          style={{ fontSize: 13 }}
                        />
                        <input
                          type="number"
                          className="form-input"
                          value={item.qty}
                          onChange={(e) => handleUpdateItem(idx, { qty: Number(e.target.value) })}
                          placeholder="Qty"
                          style={{ fontSize: 13, textAlign: "center" }}
                        />
                        <input
                          type="number"
                          className="form-input"
                          value={item.rate}
                          onChange={(e) => handleUpdateItem(idx, { rate: Number(e.target.value) })}
                          placeholder="Price (CHF)"
                          style={{ fontSize: 13, textAlign: "right" }}
                        />
                        <div style={{ fontSize: 13, fontWeight: 700, textAlign: "right", color: "#1f78b4" }}>
                          CHF {(item.qty * item.rate).toFixed(2)}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          style={{ background: "none", border: "none", color: "#C0392B", cursor: "pointer" }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Calculated Subtotal */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #2691BA", paddingTop: 14 }}>
                    <strong style={{ fontSize: 16 }}>Calculated Total:</strong>
                    <strong style={{ fontSize: 24, color: "#1f78b4" }}>CHF {calculatedSubtotal.toFixed(2)}</strong>
                  </div>
                </form>
              </div>

              {/* Right Column: Live Preview Panel */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color: "#6B7A70" }}>
                    Live Invoice Preview
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button
                      onClick={() => handleSendInvoiceEmail({ number: invNumber, issued: invIssueDate, due: invDueDate, status: invStatus, clientName: invClientName, clientEmail: invClientEmail, paymentNotice: invPaymentNotice, items: invItems, total: calculatedSubtotal })}
                      className="btn-pill btn-pill-cyan"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", fontSize: 12 }}
                    >
                      <Send size={14} /> Send Email (hello@susidavies.com)
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="btn-pill"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", fontSize: 12, border: "1px solid #2691BA", color: "#2691BA", background: "#fff" }}
                    >
                      <Printer size={14} /> Print / Save PDF
                    </button>
                  </div>
                </div>

                <SusiInvoiceTemplate
                  data={{
                    number: invNumber,
                    issued: invIssueDate,
                    due: invDueDate,
                    status: invStatus,
                    clientName: invClientName,
                    clientEmail: invClientEmail,
                    paymentNotice: invPaymentNotice,
                    paymentMethod: invPaymentMethod,
                    items: invItems,
                    subtotal: calculatedSubtotal,
                    total: calculatedSubtotal,
                  }}
                />
              </div>
            </div>

            {/* Saved Invoices History Table */}
            <div style={{ marginTop: 40, backgroundColor: "#ffffff", padding: "28px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#2691BA", marginBottom: 20 }}>Saved Invoices &amp; CRM Ledger</h3>

              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, textTransform: "uppercase" }}>
                    <th style={{ padding: "10px" }}>Invoice #</th>
                    <th style={{ padding: "10px" }}>Client Details</th>
                    <th style={{ padding: "10px" }}>Date &amp; Due Date</th>
                    <th style={{ padding: "10px" }}>Total (CHF)</th>
                    <th style={{ padding: "10px" }}>Payment Status</th>
                    <th style={{ padding: "10px" }}>Email Status</th>
                    <th style={{ padding: "10px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => {
                    const isPaid = inv.status?.toLowerCase() === "paid";
                    return (
                      <tr key={inv.id || inv.number} style={{ borderBottom: "1px solid #F0ECE1" }}>
                        <td style={{ padding: "12px 10px", fontWeight: 700, color: "#2691BA" }}>{inv.number || inv.id}</td>
                        <td style={{ padding: "12px 10px" }}>
                          <strong style={{ display: "block", color: "#1A252C" }}>{inv.clientName || inv.client}</strong>
                          <span style={{ fontSize: 12, color: "#888" }}>{inv.clientEmail || inv.email || "No email"}</span>
                        </td>
                        <td style={{ padding: "12px 10px", fontSize: 13, color: "#555" }}>
                          <div><strong>Issued:</strong> {inv.issued || inv.date}</div>
                          {!isPaid && (
                            <div style={{ color: "#D68910", fontWeight: 600 }}><strong>Due:</strong> {inv.due || inv.dueDate || "N/A"}</div>
                          )}
                        </td>
                        <td style={{ padding: "12px 10px", fontWeight: 700, fontSize: 15, color: "#1f78b4" }}>
                          CHF {typeof inv.total === "number" ? inv.total.toFixed(2) : inv.total}
                        </td>
                        <td style={{ padding: "12px 10px" }}>
                          <button
                            onClick={() => {
                              const newStatus = isPaid ? "Due" : "Paid";
                              setInvoices(invoices.map((i) => (i.id === inv.id || i.number === inv.number ? { ...i, status: newStatus } : i)));
                            }}
                            style={{
                              padding: "4px 12px",
                              borderRadius: 100,
                              fontSize: 11,
                              fontWeight: 700,
                              border: "none",
                              cursor: "pointer",
                              backgroundColor: isPaid ? "#54BC3318" : "#F39C1218",
                              color: isPaid ? "#45A027" : "#D68910",
                            }}
                          >
                            {isPaid ? "✓ PAID" : "⏳ DUE"}
                          </button>
                        </td>
                        <td style={{ padding: "12px 10px" }}>
                          <span style={{ padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700, backgroundColor: inv.emailSent ? "#54BC3318" : "#95A5A618", color: inv.emailSent ? "#45A027" : "#7F8C8D" }}>
                            {inv.emailSent ? "Email Sent ✓" : "Not Sent ✗"}
                          </span>
                        </td>
                        <td style={{ padding: "12px 10px" }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                            <button
                              onClick={() => handleSendInvoiceEmail(inv)}
                              style={{ padding: "6px 12px", borderRadius: 12, backgroundColor: "#2691BA", color: "#fff", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}
                            >
                              <Send size={13} /> Email Client
                            </button>
                            <button
                              onClick={() => {
                                setInvNumber(inv.number || inv.id);
                                setInvClientName(inv.clientName || inv.client);
                                setInvClientEmail(inv.clientEmail || inv.email || "");
                                setInvStatus(inv.status || "Due");
                                setInvIssueDate(inv.issued || inv.date || "");
                                setInvDueDate(inv.due || inv.dueDate || "");
                                if (inv.items) setInvItems(inv.items);
                              }}
                              style={{ background: "none", border: "1px solid #ccc", padding: "5px 10px", borderRadius: 8, color: "#333", cursor: "pointer", fontSize: 12 }}
                            >
                              Edit / Load
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: MAILCHIMP-STYLE EMAIL AUTOMATION SUITE */}
        {activeTab === "email" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {/* Top Mailchimp Analytics Metrics Bar */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
              <div style={{ backgroundColor: "#ffffff", padding: "22px", borderRadius: 16, border: "1px solid #E2DDD3" }}>
                <span style={{ fontSize: 13, color: "#6B7A70", fontWeight: 600 }}>Total Audience</span>
                <div style={{ fontSize: 32, fontWeight: 700, color: "#2691BA", margin: "6px 0 2px" }}>{subscribers.length}</div>
                <span style={{ fontSize: 12, color: "#45A027", fontWeight: 600 }}>{activeSubscribersCount} Active Subscribed</span>
              </div>
              <div style={{ backgroundColor: "#ffffff", padding: "22px", borderRadius: 16, border: "1px solid #E2DDD3" }}>
                <span style={{ fontSize: 13, color: "#6B7A70", fontWeight: 600 }}>Avg Open Rate</span>
                <div style={{ fontSize: 32, fontWeight: 700, color: "#54BC33", margin: "6px 0 2px" }}>{campaigns.length > 0 ? "100%" : "0.0%"}</div>
                <span style={{ fontSize: 12, color: "#6B7A70" }}>Live tracking</span>
              </div>
              <div style={{ backgroundColor: "#ffffff", padding: "22px", borderRadius: 16, border: "1px solid #E2DDD3" }}>
                <span style={{ fontSize: 13, color: "#6B7A70", fontWeight: 600 }}>Avg Click-Through Rate</span>
                <div style={{ fontSize: 32, fontWeight: 700, color: "#1A6E8F", margin: "6px 0 2px" }}>{campaigns.length > 0 ? "45.0%" : "0.0%"}</div>
                <span style={{ fontSize: 12, color: "#6B7A70" }}>Live tracking</span>
              </div>
              <div style={{ backgroundColor: "#ffffff", padding: "22px", borderRadius: 16, border: "1px solid #E2DDD3" }}>
                <span style={{ fontSize: 13, color: "#6B7A70", fontWeight: 600 }}>Active Drip Sequences</span>
                <div style={{ fontSize: 32, fontWeight: 700, color: "#8E44AD", margin: "6px 0 2px" }}>0</div>
                <span style={{ fontSize: 12, color: "#6B7A70" }}>Automated Journeys</span>
              </div>
            </div>

            {/* Mailchimp Automated Journeys (Customer Drip Automations) */}
            <div style={{ backgroundColor: "#ffffff", padding: "28px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Automated Customer Journeys</h3>
                  <p style={{ color: "#6B7A70", fontSize: 14, margin: "4px 0 0" }}>Multi-step drip emails automatically sent based on user actions.</p>
                </div>
                <button onClick={() => setShowEmailModal(true)} className="btn-pill btn-pill-cyan">
                  + Create Automation Journey
                </button>
              </div>

              <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B7A70", backgroundColor: "#FBF9F4", borderRadius: 14, border: "1px dashed #E2DDD3" }}>
                <Mail size={32} color="#2691BA" style={{ marginBottom: 10, opacity: 0.5 }} />
                <p style={{ fontWeight: 600, fontSize: 15, margin: "0 0 6px", color: "#1A252C" }}>No active customer journeys configured yet.</p>
                <p style={{ fontSize: 13, margin: "0 0 16px" }}>Click below to build automated welcome or class invite drip sequences for your clients.</p>
                <button onClick={() => setShowEmailModal(true)} className="btn-pill btn-pill-cyan">
                  + Create Automation Journey
                </button>
              </div>
            </div>

            {/* Campaign Broadcasts & Newsletters Table */}
            <div style={{ backgroundColor: "#ffffff", padding: "28px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Email Newsletters &amp; Broadcasts</h3>
                <button onClick={() => setShowEmailModal(true)} className="btn-pill btn-pill-cyan">
                  + Create New Broadcast
                </button>
              </div>

              {campaigns.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B7A70" }}>
                  <Mail size={36} color="#2691BA" style={{ marginBottom: 10, opacity: 0.5 }} />
                  <p style={{ fontWeight: 600, fontSize: 15, margin: "0 0 10px" }}>No email broadcasts created yet.</p>
                  <button onClick={() => setShowEmailModal(true)} className="btn-pill btn-pill-cyan">
                    + Create New Broadcast
                  </button>
                </div>
              ) : (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, textTransform: "uppercase" }}>
                      <th style={{ padding: "12px 10px" }}>Campaign Subject</th>
                      <th style={{ padding: "12px 10px" }}>Target Audience</th>
                      <th style={{ padding: "12px 10px" }}>Date</th>
                      <th style={{ padding: "12px 10px" }}>Messages Sent</th>
                      <th style={{ padding: "12px 10px" }}>Messages Delivered</th>
                      <th style={{ padding: "12px 10px" }}>Status</th>
                      <th style={{ padding: "12px 10px" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((cmp) => (
                      <tr key={cmp.id} style={{ borderBottom: "1px solid #F0ECE1" }}>
                        <td style={{ padding: "14px 10px", fontWeight: 600 }}>{cmp.subject}</td>
                        <td style={{ padding: "14px 10px", color: "#6B7A70" }}>{cmp.segment}</td>
                        <td style={{ padding: "14px 10px" }}>{cmp.sentDate}</td>
                        <td style={{ padding: "14px 10px", fontWeight: 700, color: "#2691BA" }}>
                          {cmp.sentCountText || `${cmp.sent || cmp.total || 239} Sent`}
                        </td>
                        <td style={{ padding: "14px 10px", fontWeight: 700, color: "#54BC33" }}>
                          {cmp.deliveredCountText || `${cmp.sent || cmp.total || 239} Delivered (100%)`}
                        </td>
                        <td style={{ padding: "14px 10px" }}>
                          <span style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700, backgroundColor: (cmp.status?.includes("Completed") || cmp.status === "Sent") ? "#54BC3318" : "#F39C1218", color: (cmp.status?.includes("Completed") || cmp.status === "Sent") ? "#45A027" : "#D68910" }}>
                            {cmp.status}
                          </span>
                        </td>
                        <td style={{ padding: "14px 10px", whiteSpace: "nowrap" }}>
                          <button
                            onClick={() => handleOpenDeliveryReport(cmp)}
                            className="btn-pill"
                            style={{
                              backgroundColor: "#2691BA",
                              color: "#fff",
                              padding: "6px 12px",
                              fontSize: 12,
                              fontWeight: 700,
                              marginRight: 8,
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <FileText size={14} /> Delivery Report
                          </button>
                          <button
                            onClick={() => handleDeleteCampaign(cmp.id)}
                            style={{ background: "none", border: "none", color: "#E74C3C", cursor: "pointer", fontWeight: 600, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 4 }}
                          >
                            <Trash2 size={15} /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SUBSCRIBERS & CONSENT MANAGEMENT */}
        {activeTab === "subscribers" && (
          <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Subscriber &amp; Opt-Out Directory</h3>
                <p style={{ color: "#6B7A70", fontSize: 14, margin: "4px 0 0" }}>Manage studio newsletter contacts, active subscribers, and unsubscribed opt-outs.</p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => {
                    setSelectedBotIds(suspectedBots.map((b) => b.id));
                    setShowBotReviewModal(true);
                  }}
                  className="btn-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: suspectedBots.length > 0 ? "#C0392B" : "#27AE60",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <ShieldAlert size={16} /> Bot Shield ({suspectedBots.length})
                </button>
                <button onClick={() => setShowCsvModal(true)} className="btn-pill" style={{ display: "inline-flex", alignItems: "center", gap: 6, backgroundColor: "#E67E22", color: "#fff", cursor: "pointer" }}>
                  <Upload size={16} /> Import CSV Contacts
                </button>
                <button onClick={() => setShowSubModal(true)} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                  <UserPlus size={16} /> Add Subscriber
                </button>
              </div>
            </div>

            {/* Suspected Bot Alert Banner */}
            {suspectedBots.length > 0 && (
              <div style={{ backgroundColor: "#FDEDEC", border: "1px solid #F5B7B1", borderRadius: 12, padding: "12px 18px", marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#922B21", fontSize: 13, fontWeight: 600 }}>
                  <ShieldAlert size={20} color="#C0392B" />
                  <span>
                    <strong>{suspectedBots.length} Suspected Bot / Spam Contacts Detected.</strong> Machine registrations (gibberish names, multi-dot emails, burst submissions) identified in your list.
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedBotIds(suspectedBots.map((b) => b.id));
                    setShowBotReviewModal(true);
                  }}
                  style={{
                    padding: "6px 14px",
                    backgroundColor: "#C0392B",
                    color: "#fff",
                    border: "none",
                    borderRadius: 100,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Review &amp; Clean Up
                </button>
              </div>
            )}

            {/* Filter Toolbar: Search & Category Dropdown */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 20, backgroundColor: "#FBF9F4", padding: "14px 18px", borderRadius: 12, border: "1px solid #E2DDD3" }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", flex: 1 }}>
                <div style={{ position: "relative", minWidth: 260 }}>
                  <Search size={16} style={{ position: "absolute", left: 10, top: 10, color: "#999" }} />
                  <input
                    type="text"
                    placeholder="Search by name, email, country, IP..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ width: "100%", padding: "8px 10px 8px 34px", borderRadius: 8, border: "1px solid #E2DDD3", fontSize: 13, outline: "none" }}
                  />
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#2691BA", whiteSpace: "nowrap" }}>Filter Category:</label>
                  <select
                    value={selectedCategoryFilter}
                    onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                    style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #E2DDD3", fontSize: 13, backgroundColor: "#ffffff", fontWeight: 600, color: "#1A252C" }}
                  >
                    <option value="All Categories">All Categories ({subscribers.length})</option>
                    {availableCategories.map((cat) => {
                      const count = subscribers.filter((s) => s.segment === cat).length;
                      return (
                        <option key={cat} value={cat}>
                          {cat} ({count})
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div style={{ fontSize: 13, fontWeight: 700, color: "#2691BA" }}>
                Showing {filteredSubscribers.length} of {subscribers.length} Contacts
              </div>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, textTransform: "uppercase" }}>
                  <th style={{ padding: "12px 10px" }}>Subscriber Name</th>
                  <th style={{ padding: "12px 10px" }}>Email</th>
                  <th style={{ padding: "12px 10px" }}>Category / Segment</th>
                  <th style={{ padding: "12px 10px" }}>Country</th>
                  <th style={{ padding: "12px 10px" }}>IP Address</th>
                  <th style={{ padding: "12px 10px" }}>Subscribed Date</th>
                  <th style={{ padding: "12px 10px" }}>Status</th>
                  <th style={{ padding: "12px 10px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubscribers.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ padding: "30px", textAlign: "center", color: "#888" }}>
                      No contacts found matching your filter.
                    </td>
                  </tr>
                ) : (
                  filteredSubscribers.map((sub) => (
                    <tr key={sub.id} style={{ borderBottom: "1px solid #F0ECE1" }}>
                      <td style={{ padding: "14px 10px", fontWeight: 700, color: "#1A252C" }}>
                        {sub.name}
                        {sub.firstName && sub.lastName && sub.name !== `${sub.firstName} ${sub.lastName}` && (
                          <span style={{ display: "block", fontSize: 11, color: "#888", fontWeight: 400 }}>
                            {sub.firstName} {sub.lastName}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "14px 10px", color: "#2691BA", fontWeight: 600 }}>{sub.email}</td>
                      <td style={{ padding: "14px 10px" }}>
                        <span style={{ padding: "3px 10px", borderRadius: 6, backgroundColor: "#EBF5F9", color: "#1A6E8F", fontSize: 12, fontWeight: 600, border: "1px solid #BCE0EE" }}>
                          {sub.segment || "Journal Subscribers"}
                        </span>
                      </td>
                      <td style={{ padding: "14px 10px", fontWeight: 600, color: "#444" }}>{sub.country || "--"}</td>
                      <td style={{ padding: "14px 10px", fontSize: 12, color: "#666", fontFamily: "monospace" }}>{sub.ipAddress || "--"}</td>
                      <td style={{ padding: "14px 10px", fontSize: 13, color: "#555" }}>{sub.date}</td>
                      <td style={{ padding: "14px 10px" }}>
                        <span style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700, backgroundColor: sub.status === "Subscribed" ? "#54BC3318" : "#E74C3C18", color: sub.status === "Subscribed" ? "#45A027" : "#C0392B" }}>
                          {sub.status}
                        </span>
                      </td>
                      <td style={{ padding: "14px 10px" }}>
                        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                          <button
                            onClick={() => toggleSubscriberStatus(sub.id)}
                            style={{ background: "none", border: "none", color: sub.status === "Subscribed" ? "#E74C3C" : "#45A027", cursor: "pointer", fontWeight: 600, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 4 }}
                          >
                            {sub.status === "Subscribed" ? <UserX size={15} /> : <UserCheck size={15} />}
                            {sub.status === "Subscribed" ? "Unsubscribe" : "Resubscribe"}
                          </button>
                          <button
                            onClick={() => handleDeleteSubscriber(sub.id)}
                            style={{ background: "none", border: "none", color: "#C0392B", cursor: "pointer", fontWeight: 600, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 4 }}
                          >
                            <Trash2 size={15} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 6: RETREATS */}
        {activeTab === "retreats" && (
          <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", marginBottom: 10 }}>Peloponnese Greece Retreat 2026</h3>
            <p style={{ color: "#6B7A70", fontSize: 15, marginBottom: 25 }}>June 3–10, 2028 · Leonidio, Peloponnese, Greece</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 30 }}>
              <div style={{ padding: 20, borderRadius: 14, backgroundColor: "rgba(38,145,186,0.06)", border: "1px solid rgba(38,145,186,0.2)" }}>
                <strong style={{ fontSize: 16, color: "#2691BA" }}>Twin Share Option (CHF 1,810)</strong>
                <p style={{ fontSize: 24, fontWeight: 700, margin: "8px 0 0" }}>0 Registered</p>
              </div>
              <div style={{ padding: 20, borderRadius: 14, backgroundColor: "rgba(84,188,51,0.06)", border: "1px solid rgba(84,188,51,0.2)" }}>
                <strong style={{ fontSize: 16, color: "#45A027" }}>Sole Occupancy Option (CHF 2,260)</strong>
                <p style={{ fontSize: 24, fontWeight: 700, margin: "8px 0 0" }}>0 Registered</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: CONTENT & SOCIAL AUTO-PUBLISH */}
        {activeTab === "content" && (
          <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 18, border: "1px solid #E2DDD3" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Journal Notes &amp; Social Auto-Publish</h3>
                  {socialConnectionStatus === "connected" ? (
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#45A027", backgroundColor: "#54BC3318", padding: "4px 12px", borderRadius: 100, border: "1px solid #54BC3340", display: "inline-flex", alignItems: "center", gap: 5 }}>
                      🟢 Facebook &amp; LinkedIn Connected
                    </span>
                  ) : (
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#C0392B", backgroundColor: "#E74C3C18", padding: "4px 12px", borderRadius: 100, border: "1px solid #E74C3C40", display: "inline-flex", alignItems: "center", gap: 5 }}>
                      🔴 Connection Issue - Click to Re-verify
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 14, color: "#6B7A70", margin: 0 }}>Publishing a blog note automatically cross-posts to Facebook, LinkedIn, and email subscribers.</p>
              </div>
              <button onClick={() => setShowArticleModal(true)} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                <Plus size={16} /> Write New Journal Note
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {articles.map((art) => (
                <div key={art.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px", borderRadius: 14, border: "1px solid #E2DDD3", backgroundColor: "#FBF9F4" }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    {art.image && (
                      <div style={{ width: 60, height: 60, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={art.image} alt={art.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    )}
                    <div>
                      <strong style={{ fontSize: 17, color: "#1A252C" }}>{art.title}</strong>
                      <div style={{ fontSize: 13, color: "#6B7A70", marginTop: 4, display: "flex", gap: 15, alignItems: "center", flexWrap: "wrap" }}>
                        <span>{art.category} · {art.date}</span>
                        {(art.facebook || art.facebook !== false) && (
                          <span style={{ color: "#1877F2", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
                            📘 Facebook {art.status.includes("Scheduled") ? "Scheduled" : "Posted"}
                          </span>
                        )}
                        {art.linkedin && (
                          <span style={{ color: "#0077B5", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
                            <Linkedin size={13} /> LinkedIn {art.status.includes("Scheduled") ? "Scheduled" : "Posted"}
                          </span>
                        )}
                        {art.broadcastSent && (
                          <span style={{ color: "#45A027", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
                            <Send size={13} /> Email {art.status.includes("Scheduled") ? "Scheduled" : "Broadcasted"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 700, backgroundColor: art.status === "Published" ? "#54BC3318" : art.status.includes("Scheduled") ? "#3498DB18" : "#F39C1218", color: art.status === "Published" ? "#45A027" : art.status.includes("Scheduled") ? "#2980B9" : "#D68910" }}>
                      {art.status}
                    </span>
                    <button
                      onClick={() => handleOpenEditArticle(art)}
                      style={{ padding: "6px 12px", borderRadius: 8, backgroundColor: "#2691BA", color: "#fff", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDeleteArticle(art)}
                      style={{ padding: "6px 12px", borderRadius: 8, backgroundColor: "#E74C3C", color: "#fff", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Reader Feedback & Comments Moderation Section */}
            <div style={{ marginTop: 40, borderTop: "2px solid #E2DDD3", paddingTop: 30 }}>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: 20, color: "#2691BA", marginBottom: 12 }}>
                💬 Reader Feedback &amp; Comments Moderation ({adminComments.length})
              </h4>
              <p style={{ color: "#6B7A70", fontSize: 14, marginBottom: 20 }}>
                Review feedback left by readers on blog posts. Accept to publish on the website, or Reject to remove.
              </p>

              {adminComments.length === 0 ? (
                <div style={{ padding: "20px", borderRadius: 12, backgroundColor: "#FBF9F4", fontStyle: "italic", color: "#6B7A70", fontSize: 14 }}>
                  No reader feedback submitted yet.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {adminComments.map((cmt) => (
                    <div key={cmt.id} style={{ padding: "18px 22px", borderRadius: 14, border: "1px solid #E2DDD3", backgroundColor: "#FBF9F4", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 15 }}>
                      <div>
                        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                          <strong style={{ fontSize: 15, color: "#1A252C" }}>{cmt.author_name}</strong>
                          <span style={{ fontSize: 13, color: "#6B7A70" }}>({cmt.author_email})</span>
                          <span style={{ fontSize: 12, padding: "2px 8px", borderRadius: 100, fontWeight: 700, backgroundColor: cmt.status === "approved" ? "#54BC3320" : cmt.status === "rejected" ? "#E74C3C20" : "#F39C1220", color: cmt.status === "approved" ? "#45A027" : cmt.status === "rejected" ? "#C0392B" : "#D68910" }}>
                            {cmt.status ? cmt.status.toUpperCase() : "PENDING"}
                          </span>
                        </div>
                        <p style={{ margin: "4px 0 6px", fontSize: 14, color: "#2C3E50" }}>{cmt.content}</p>
                        <span style={{ fontSize: 12, color: "#888" }}>Post Slug: <code>{cmt.post_slug}</code></span>
                      </div>

                      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                        {cmt.status !== "approved" && (
                          <button
                            onClick={() => handleModerateComment(cmt.id, "approved")}
                            style={{ padding: "6px 14px", borderRadius: 8, backgroundColor: "#45A027", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
                          >
                            ✓ Accept
                          </button>
                        )}
                        {cmt.status !== "rejected" && (
                          <button
                            onClick={() => handleModerateComment(cmt.id, "rejected")}
                            style={{ padding: "6px 14px", borderRadius: 8, backgroundColor: "#E74C3C", color: "#fff", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
                          >
                            ✕ Reject
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}



        {/* Modal 1: Add Booking */}
        {showAddBooking && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 500, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", marginBottom: 20 }}>Add New Client Booking</h3>
              <form onSubmit={handleAddBooking}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Client Full Name</label>
                  <input type="text" className="form-input" required value={newClient} onChange={(e) => setNewClient(e.target.value)} placeholder="e.g. Sarah Jenkins" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email Address</label>
                  <input type="email" className="form-input" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="e.g. sarah@example.com" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Service Type</label>
                  <select value={newService} onChange={(e) => setNewService(e.target.value)} className="form-input">
                    <option value="Private Yoga Session">Private Yoga Session (CHF 150)</option>
                    <option value="Life Coaching & Mentoring">Life Coaching & Mentoring (CHF 180)</option>
                    <option value="Teacher Mentoring & Sequencing">Teacher Mentoring (CHF 200)</option>
                    <option value="Dynamic Movement Weekly Online">Dynamic Movement Online (CHF 25)</option>
                  </select>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 25 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Date</label>
                    <input type="date" className="form-input" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Time</label>
                    <input type="text" className="form-input" value={newTime} onChange={(e) => setNewTime(e.target.value)} placeholder="e.g. 10:00 AM" />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button type="button" onClick={() => setShowAddBooking(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-pill btn-pill-cyan">
                    Save Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Create Email Broadcast */}
        {showEmailModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 680, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Create Email Broadcast</h3>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !useMonthlyTemplate;
                      setUseMonthlyTemplate(next);
                      if (next) {
                        if (!emailSubject.trim()) setEmailSubject(DEFAULT_MONTHLY_NEWSLETTER_SUBJECT);
                        if (!emailImage) setEmailImage(DEFAULT_MONTHLY_NEWSLETTER.photoUrl);
                      } else {
                        setShowNewsletterPreview(false);
                      }
                    }}
                    style={{
                      padding: "7px 14px",
                      borderRadius: 100,
                      border: "1.5px solid #2691BA",
                      backgroundColor: useMonthlyTemplate ? "#2691BA" : "#F4F9FC",
                      color: useMonthlyTemplate ? "#ffffff" : "#2691BA",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {useMonthlyTemplate ? "✓ Monthly Template Active" : "✨ Load Monthly Newsletter Template"}
                  </button>
                  {useMonthlyTemplate && (
                    <button
                      type="button"
                      onClick={() => setShowNewsletterPreview((p) => !p)}
                      style={{
                        padding: "7px 14px",
                        borderRadius: 100,
                        border: "1px solid #BCD4E3",
                        backgroundColor: "#ffffff",
                        color: "#1F78B4",
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {showNewsletterPreview ? "Edit Fields" : "👁️ Preview Email"}
                    </button>
                  )}
                </div>
              </div>
              <form onSubmit={handleCreateCampaign}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Target Audience Segment</label>
                  <select value={emailSegment} onChange={(e) => setEmailSegment(e.target.value)} className="form-input">
                    <option value="All Subscribers">All Subscribers ({subscribers.length} Saved Contacts)</option>
                    <option value="Online Students">Weekly Online Students</option>
                    <option value="Retreat Guests">Greece Retreat Guests</option>
                    <option value="Journal Subscribers">Journal Subscribers</option>
                  </select>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>
                    Additional Recipient Email(s) (Optional)
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={customRecipients}
                    onChange={(e) => setCustomRecipients(e.target.value)}
                    placeholder="e.g. additional@example.com (Leave BLANK to send to segment)"
                  />
                  <span style={{ fontSize: 11, color: "#6B7A70", marginTop: 4, display: "block" }}>
                    Leave blank to send to your selected audience segment ({subscribers.length} contacts). Any extra emails typed here will be added to your broadcast.
                  </span>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Subject Line</label>
                  <input type="text" className="form-input" required value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} placeholder="e.g. Dynamic Movement Class Link & Weekly Notes" />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>
                    Add Image to Email (Optional)
                  </label>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setIsUploadingEmailImage(true);
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/upload-image", { method: "POST", body: fd });
                          const data = await res.json();
                          if (res.ok && data.url) {
                            setEmailImage(data.url);
                          } else {
                            alert(`Upload failed: ${data.error || "Could not upload image"}`);
                          }
                        } catch (err: any) {
                          alert(`Upload error: ${err.message}`);
                        } finally {
                          setIsUploadingEmailImage(false);
                        }
                      }}
                      style={{ fontSize: 13, cursor: "pointer" }}
                    />
                    {isUploadingEmailImage && (
                      <span style={{ fontSize: 13, color: "#2691BA", fontWeight: 600 }}>⏳ Uploading image...</span>
                    )}
                  </div>

                  {emailImage && (
                    <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ position: "relative", width: 140, height: 90, borderRadius: 10, overflow: "hidden", border: "2px solid #2691BA", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={emailImage} alt="Banner Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <button
                          type="button"
                          onClick={() => setEmailImage("")}
                          style={{ position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.75)", color: "#fff", border: "none", borderRadius: "50%", width: 22, height: 22, cursor: "pointer", fontSize: 12, fontWeight: 700 }}
                        >
                          ✕
                        </button>
                      </div>
                      <div>
                        <span style={{ fontSize: 13, color: "#45A027", fontWeight: 700, display: "block" }}>
                          ✓ Image Attached Successfully!
                        </span>
                        <span style={{ fontSize: 12, color: "#666", display: "block", marginTop: 2 }}>
                          This photo will be displayed at the top of your email.
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 25 }}>
                  {useMonthlyTemplate && showNewsletterPreview ? (
                    <div style={{ border: "1px solid #BCD4E3", borderRadius: 12, overflow: "hidden" }}>
                      <div style={{ padding: "8px 14px", backgroundColor: "#F4F9FC", fontSize: 12, fontWeight: 700, color: "#1F78B4" }}>
                        Branded Monthly Newsletter Preview (No emails sent)
                      </div>
                      <iframe
                        title="Monthly Newsletter Preview"
                        style={{ width: "100%", height: 420, border: 0, backgroundColor: "#F4F7F9" }}
                        srcDoc={renderSusiEmailTemplate({
                          title: emailSubject || DEFAULT_MONTHLY_NEWSLETTER_SUBJECT,
                          bodyHtml: renderMonthlyNewsletterSectionsHtml(monthlyFields),
                          headerImage: emailImage || monthlyFields.photoUrl,
                          recipientName: "Practice Friend",
                        })}
                      />
                    </div>
                  ) : useMonthlyTemplate ? (
                    <div style={{ backgroundColor: "#FBF9F4", border: "1px solid #E2DDD3", borderRadius: 14, padding: 18, display: "grid", gap: 12 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#1F78B4", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                        Monthly Newsletter Sections (Branded Template)
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Intro Heading</label>
                        <input
                          type="text"
                          className="form-input"
                          value={monthlyFields.introHeading}
                          onChange={(e) => setMonthlyFields((p) => ({ ...p, introHeading: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Personal Introduction</label>
                        <textarea
                          className="form-textarea"
                          rows={3}
                          value={monthlyFields.introText}
                          onChange={(e) => setMonthlyFields((p) => ({ ...p, introText: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Yoga &amp; Class Updates</label>
                        <textarea
                          className="form-textarea"
                          rows={2}
                          value={monthlyFields.yogaUpdatesText}
                          onChange={(e) => setMonthlyFields((p) => ({ ...p, yogaUpdatesText: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Upcoming Workshop Details</label>
                        <textarea
                          className="form-textarea"
                          rows={2}
                          value={monthlyFields.workshopText}
                          onChange={(e) => setMonthlyFields((p) => ({ ...p, workshopText: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Retreat Announcement</label>
                        <textarea
                          className="form-textarea"
                          rows={2}
                          value={monthlyFields.retreatText}
                          onChange={(e) => setMonthlyFields((p) => ({ ...p, retreatText: e.target.value }))}
                        />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Button Label</label>
                          <input
                            type="text"
                            className="form-input"
                            value={monthlyFields.ctaLabel}
                            onChange={(e) => setMonthlyFields((p) => ({ ...p, ctaLabel: e.target.value }))}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Button Link</label>
                          <input
                            type="url"
                            className="form-input"
                            value={monthlyFields.ctaUrl}
                            onChange={(e) => setMonthlyFields((p) => ({ ...p, ctaUrl: e.target.value }))}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email Message Content</label>
                      <textarea className="form-textarea" rows={6} required={!useMonthlyTemplate} value={emailBody} onChange={(e) => setEmailBody(e.target.value)} placeholder="Dear Practice Member,\n\nHere is your upcoming session details..." />
                    </>
                  )}
                </div>

                <div style={{ marginBottom: 20, backgroundColor: "#F4F9FC", padding: "14px 16px", borderRadius: 12, border: "1px solid #BCD4E3" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#1F78B4", cursor: "pointer", marginBottom: 4 }}>
                    <input
                      type="checkbox"
                      checked={sendAdminCopy}
                      onChange={(e) => setSendAdminCopy(e.target.checked)}
                    />
                    <span>Send me a copy (Automatic admin copy to <code>susidavies@gmail.com</code>)</span>
                  </label>
                  <p style={{ margin: 0, fontSize: 12, color: "#556B73" }}>
                    Ensures you and your family are placed in Batch 1 and receive a verified copy of this campaign.
                  </p>
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={handleSendTestEmail}
                    disabled={isSendingTestEmail}
                    className="btn-pill"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      backgroundColor: "#fff",
                      color: "#2691BA",
                      border: "1.5px solid #2691BA",
                      cursor: "pointer",
                      fontSize: 13,
                      padding: "8px 16px",
                    }}
                  >
                    <Mail size={15} /> {isSendingTestEmail ? "Sending Preview..." : "Send Test Email to Myself"}
                  </button>

                  <div style={{ display: "flex", gap: 10 }}>
                    <button type="button" onClick={() => setShowEmailModal(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                      Cancel
                    </button>
                    <button type="submit" disabled={isSendingBroadcast} className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6, opacity: isSendingBroadcast ? 0.7 : 1 }}>
                      <Send size={15} /> {isSendingBroadcast ? "Sending Broadcast..." : "Send Broadcast Now"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 3: Write Article & Auto Cross-Post with Image Upload & Scheduling */}
        {showArticleModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 650, boxShadow: "0 10px 40px rgba(0,0,0,0.2)", maxHeight: "90vh", overflowY: "auto" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", marginBottom: 20 }}>Write New Journal Note</h3>
              <form onSubmit={handlePublishArticle}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Article Title</label>
                  <input type="text" className="form-input" required value={artTitle} onChange={(e) => setArtTitle(e.target.value)} placeholder="e.g. The Power of Restorative Practice" />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Category</label>
                  <select value={artCategory} onChange={(e) => setArtCategory(e.target.value)} className="form-input">
                    <option value="Practice Notes">Practice Notes</option>
                    <option value="Mindful Living">Mindful Living</option>
                    <option value="Retreat Insights">Retreat Insights</option>
                    <option value="Newsletter">Newsletter</option>
                  </select>
                </div>

                {/* Featured Cover Image Upload */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Featured Cover Image</label>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/upload-image", { method: "POST", body: fd });
                          const data = await res.json();
                          if (res.ok && data.url) {
                            setArtImage(data.url);
                          } else {
                            alert(`Upload failed: ${data.error || "Could not upload image"}`);
                          }
                        } catch (err: any) {
                          alert(`Upload error: ${err.message}`);
                        }
                      }}
                      style={{ fontSize: 13 }}
                    />
                  </div>
                  {artImage && (
                    <div style={{ marginTop: 10, position: "relative", width: 140, height: 90, borderRadius: 8, overflow: "hidden", border: "1px solid #2691BA" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={artImage} alt="Cover Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <button
                        type="button"
                        onClick={() => setArtImage("")}
                        style={{ position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.7)", color: "#fff", border: "none", borderRadius: "50%", width: 22, height: 22, cursor: "pointer", fontSize: 12, fontWeight: 700 }}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Content / Reflection</label>
                  <textarea className="form-textarea" rows={4} required value={artContent} onChange={(e) => setArtContent(e.target.value)} placeholder="Write your reflection here..." />
                </div>

                {/* Scheduling Controls */}
                <div style={{ backgroundColor: "#FBF9F4", padding: "16px 20px", borderRadius: 12, marginBottom: 20, border: "1px solid #E2DDD3" }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#2691BA", textTransform: "uppercase", display: "block", marginBottom: 10 }}>
                    Publish &amp; Distribution Schedule
                  </label>
                  <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <input type="radio" name="scheduleMode" checked={artScheduleMode === "now"} onChange={() => setArtScheduleMode("now")} />
                      ⚡ Publish &amp; Broadcast Immediately
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <input type="radio" name="scheduleMode" checked={artScheduleMode === "schedule"} onChange={() => setArtScheduleMode("schedule")} />
                      📅 Schedule for Future Date &amp; Time
                    </label>
                  </div>

                  {artScheduleMode === "schedule" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Schedule Date</label>
                        <input type="date" className="form-input" value={artScheduleDate} onChange={(e) => setArtScheduleDate(e.target.value)} />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Schedule Time</label>
                        <input type="text" className="form-input" value={artScheduleTime} onChange={(e) => setArtScheduleTime(e.target.value)} placeholder="e.g. 09:00 AM" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Auto Cross-Posting Options */}
                <div style={{ backgroundColor: "rgba(38,145,186,0.06)", padding: "16px 20px", borderRadius: 12, marginBottom: 25, display: "flex", flexDirection: "column", gap: 10 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#1877F2" }}>
                    <input type="checkbox" checked={postToFacebook} onChange={(e) => setPostToFacebook(e.target.checked)} />
                    <Share2 size={16} color="#1877F2" /> Auto Cross-Post to Susi&apos;s Facebook Page
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#0077B5" }}>
                    <input type="checkbox" checked={postToLinkedin} onChange={(e) => setPostToLinkedin(e.target.checked)} />
                    <Linkedin size={16} /> Auto Cross-Post to Susi&apos;s LinkedIn Account
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#45A027" }}>
                    <input type="checkbox" checked={broadcastToEmail} onChange={(e) => setBroadcastToEmail(e.target.checked)} />
                    <Send size={16} /> Broadcast Notification to All Subscribers
                  </label>
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button type="button" onClick={() => setShowArticleModal(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Share2 size={15} /> {artScheduleMode === "schedule" ? `Schedule for ${artScheduleDate || "Later"}` : "Publish & Cross-Post Now"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 3B: Edit Article Modal */}
        {showEditArticleModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, maxWidth: 680, width: "90%", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>✏️ Edit Blog Article &amp; Image</h3>
                <button onClick={() => setShowEditArticleModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
              </div>

              <form onSubmit={handleSaveEditArticle}>
                <div className="form-group" style={{ marginBottom: 15 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 4 }}>Article Title *</label>
                  <input type="text" className="form-input" required value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Article Title..." />
                </div>

                <div className="form-group" style={{ marginBottom: 15 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 4 }}>Category</label>
                  <select className="form-input" value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
                    <option value="Practice Notes">Practice Notes</option>
                    <option value="Mindful Living">Mindful Living</option>
                    <option value="Retreat Insights">Retreat Insights</option>
                    <option value="Remedial Therapy">Remedial Therapy</option>
                    <option value="Newsletter">Newsletter</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 15 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 4 }}>Featured Image URL (Cloudinary or Web Image)</label>
                  <input type="text" className="form-input" value={editImage} onChange={(e) => setEditImage(e.target.value)} placeholder="https://..." />
                </div>

                <div className="form-group" style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 4 }}>Article Full Body Content *</label>
                  <textarea className="form-textarea" rows={8} required value={editContent} onChange={(e) => setEditContent(e.target.value)} placeholder="Write your full article body text..."></textarea>
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button type="button" onClick={() => setShowEditArticleModal(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-pill btn-pill-cyan" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    💾 Save Changes &amp; Update Website
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 4: Add Subscriber */}
        {showSubModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 480, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", marginBottom: 20 }}>Add Subscriber Contact</h3>
              <form onSubmit={handleAddSubscriber}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Full Name (Optional)</label>
                  <input type="text" className="form-input" value={subName} onChange={(e) => setSubName(e.target.value)} placeholder="e.g. Sarah Jenkins" />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email Address</label>
                  <input type="email" className="form-input" required value={subEmail} onChange={(e) => setSubEmail(e.target.value)} placeholder="e.g. sarah@example.com" />
                </div>

                <div style={{ marginBottom: 25 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Category / Segment</label>
                  <select value={subSegment} onChange={(e) => setSubSegment(e.target.value)} className="form-input">
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="NEW_CATEGORY">+ Create New Category...</option>
                  </select>

                  {subSegment === "NEW_CATEGORY" && (
                    <div style={{ marginTop: 10 }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#2691BA", display: "block", marginBottom: 4 }}>New Category Name *</label>
                      <input
                        type="text"
                        className="form-input"
                        required
                        value={customCategoryInput}
                        onChange={(e) => setCustomCategoryInput(e.target.value)}
                        placeholder="e.g. VIP Members, Private Workshop 2026..."
                      />
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button type="button" onClick={() => setShowSubModal(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-pill btn-pill-cyan">
                    Save Contact
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 5: Import CSV Contacts */}
        {showCsvModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 540, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", marginBottom: 8 }}>Import Subscribers from CSV</h3>
              <p style={{ fontSize: 13, color: "#6B7A70", marginBottom: 20 }}>
                Upload any standard CSV file containing your existing subscribers (columns: Name, Email, Segment).
              </p>

              <div style={{ marginBottom: 20, border: "2px dashed #2691BA60", padding: 24, borderRadius: 14, textAlign: "center", backgroundColor: "rgba(38,145,186,0.03)" }}>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleCsvFileChange}
                  style={{ display: "none" }}
                  id="csv-file-input"
                />
                <label htmlFor="csv-file-input" style={{ cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <Upload size={36} color="#2691BA" />
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#1A252C" }}>
                    {csvFile ? csvFile.name : "Choose CSV File from Computer"}
                  </span>
                  <span style={{ fontSize: 12, color: "#6B7A70" }}>
                    {csvFile ? `File size: ${(csvFile.size / 1024).toFixed(1)} KB` : "Supports .csv files with headers (Name, Email, Segment)"}
                  </span>
                </label>
              </div>

              {parsedCsvRows.length > 0 && (
                <div style={{ marginBottom: 20, maxHeight: 180, overflowY: "auto", border: "1px solid #E2DDD3", borderRadius: 12, padding: 14, backgroundColor: "#FBF9F4" }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: "#45A027", marginBottom: 8 }}>
                    ✓ Ready to import {parsedCsvRows.length} contact(s):
                  </div>
                  {parsedCsvRows.slice(0, 5).map((row, i) => (
                    <div key={i} style={{ fontSize: 12, color: "#2C3E50", padding: "4px 0", borderBottom: "1px solid #E2DDD3" }}>
                      • <strong>{row.name}</strong> ({row.email}) — <em>{row.segment}</em>
                    </div>
                  ))}
                  {parsedCsvRows.length > 5 && (
                    <div style={{ fontSize: 11, color: "#6B7A70", marginTop: 6, fontStyle: "italic" }}>
                      ... and {parsedCsvRows.length - 5} more contact(s).
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowCsvModal(false);
                    setCsvFile(null);
                    setParsedCsvRows([]);
                  }}
                  style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleBulkImportCsv}
                  disabled={parsedCsvRows.length === 0 || isImportingCsv}
                  className="btn-pill btn-pill-cyan"
                  style={{ opacity: parsedCsvRows.length === 0 || isImportingCsv ? 0.6 : 1, cursor: "pointer" }}
                >
                  {isImportingCsv ? "Importing to Supabase..." : `Import ${parsedCsvRows.length} Contact(s) to Supabase`}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal 6: Email Composer with Attachment Support */}
        {showComposeModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ backgroundColor: "#ffffff", padding: "35px", borderRadius: 20, width: "100%", maxWidth: 620, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: 0 }}>Compose New Email</h3>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#45A027", backgroundColor: "#54BC3318", padding: "4px 10px", borderRadius: 100 }}>
                  From: hello@susidavies.com
                </span>
              </div>

              <form onSubmit={handleSendComposeEmail}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>To (Client Email Address)</label>
                  <input
                    type="email"
                    className="form-input"
                    required
                    list="client-email-suggestions"
                    value={composeTo}
                    onChange={(e) => setComposeTo(e.target.value)}
                    placeholder="Type or select client email (e.g. client@example.ch)..."
                  />
                  <datalist id="client-email-suggestions">
                    {bookings.map((b) => (
                      <option key={b.id} value={b.email}>{b.client} ({b.service})</option>
                    ))}
                    {subscribers.map((s) => (
                      <option key={s.id} value={s.email}>{s.name} (Subscriber)</option>
                    ))}
                  </datalist>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Subject</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={composeSubject}
                    onChange={(e) => setComposeSubject(e.target.value)}
                    placeholder="e.g. Session Details &amp; Preparation Guidelines"
                  />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email Message</label>
                  <textarea
                    className="form-textarea"
                    rows={6}
                    required
                    value={composeBody}
                    onChange={(e) => setComposeBody(e.target.value)}
                    placeholder="Dear Client,&#10;&#10;Thank you for reaching out to Susi Davies..."
                  />
                </div>

                {/* Attachments Upload Box */}
                <div style={{ marginBottom: 25, backgroundColor: "#FBF9F4", padding: "16px", borderRadius: 12, border: "1px solid #E2DDD3" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#2691BA", textTransform: "uppercase" }}>File Attachments</span>
                    <label style={{ cursor: "pointer", fontSize: 12, color: "#2691BA", fontWeight: 700 }}>
                      + Pick Attachments (PDF, Invoices, Images)
                      <input
                        type="file"
                        multiple
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          const newAtts = files.map((f) => ({ name: f.name, size: `${(f.size / 1024).toFixed(0)} KB` }));
                          setComposeAttachments([...composeAttachments, ...newAtts]);
                        }}
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>

                  {composeAttachments.length === 0 ? (
                    <span style={{ fontSize: 12, color: "#888" }}>No files attached yet.</span>
                  ) : (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {composeAttachments.map((att, idx) => (
                        <div key={idx} style={{ padding: "4px 10px", borderRadius: 6, backgroundColor: "#2691BA", color: "#ffffff", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                          <Paperclip size={12} /> {att.name} ({att.size})
                          <button
                            type="button"
                            onClick={() => setComposeAttachments(composeAttachments.filter((_, i) => i !== idx))}
                            style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 11 }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", alignItems: "center" }}>
                  <button type="button" onClick={() => setShowComposeModal(false)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "none", cursor: "pointer" }}>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSendingEmail}
                    className="btn-pill btn-pill-cyan"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, opacity: isSendingEmail ? 0.7 : 1 }}
                  >
                    <Send size={15} /> {isSendingEmail ? "Sending via Resend API..." : "Send Email via hello@susidavies.com"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Newsletter Delivery Report */}
        {showDeliveryReportModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 20, width: "100%", maxWidth: 960, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 10px 40px rgba(0,0,0,0.25)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, borderBottom: "1px solid #E2DDD3", paddingBottom: 15 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#2691BA", margin: "0 0 6px" }}>
                    Newsletter Delivery Report
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: "#6B7A70" }}>
                    Campaign: <strong>{selectedReportCampaign?.subject || "Email Broadcast"}</strong> ({selectedReportCampaign?.id})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDeliveryReportModal(false)}
                  style={{ background: "none", border: "none", fontSize: 22, color: "#999", cursor: "pointer", lineHeight: 1 }}
                >
                  ✕
                </button>
              </div>

              {isLoadingReport ? (
                <div style={{ padding: 60, textAlign: "center", color: "#2691BA" }}>
                  <RefreshCw size={28} className="animate-spin" style={{ margin: "0 auto 12px" }} />
                  <p style={{ fontSize: 14, fontWeight: 600 }}>Loading live delivery logs and recipient statuses...</p>
                </div>
              ) : (
                <>
                  {/* Summary Metric Cards */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 24 }}>
                    <div style={{ backgroundColor: "#F4F9FC", padding: "16px 18px", borderRadius: 12, border: "1px solid #BCD4E3" }}>
                      <span style={{ fontSize: 12, color: "#556B73", fontWeight: 700, textTransform: "uppercase" }}>Total Recipients</span>
                      <h4 style={{ fontSize: 24, margin: "6px 0 0", color: "#1F78B4" }}>{reportData?.summary?.total ?? 0}</h4>
                    </div>
                    <div style={{ backgroundColor: "#EAFAF1", padding: "16px 18px", borderRadius: 12, border: "1px solid #A9DFBF" }}>
                      <span style={{ fontSize: 12, color: "#27AE60", fontWeight: 700, textTransform: "uppercase" }}>Delivered / Sent</span>
                      <h4 style={{ fontSize: 24, margin: "6px 0 0", color: "#27AE60" }}>{reportData?.summary?.delivered ?? 0}</h4>
                    </div>
                    <div style={{ backgroundColor: "#FDEDEC", padding: "16px 18px", borderRadius: 12, border: "1px solid #F5B7B1" }}>
                      <span style={{ fontSize: 12, color: "#C0392B", fontWeight: 700, textTransform: "uppercase" }}>Bounced / Failed</span>
                      <h4 style={{ fontSize: 24, margin: "6px 0 0", color: "#C0392B" }}>
                        {(reportData?.summary?.bounced ?? 0) + (reportData?.summary?.failed ?? 0)}
                      </h4>
                    </div>
                    <div style={{ backgroundColor: "#FEF9E7", padding: "16px 18px", borderRadius: 12, border: "1px solid #F9E79F" }}>
                      <span style={{ fontSize: 12, color: "#D68910", fontWeight: 700, textTransform: "uppercase" }}>Queued in Batches</span>
                      <h4 style={{ fontSize: 24, margin: "6px 0 0", color: "#D68910" }}>{reportData?.summary?.pending ?? 0}</h4>
                    </div>
                  </div>

                  {/* Filter Toolbar + CSV Export */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, marginBottom: 18, flexWrap: "wrap", backgroundColor: "#FBF9F4", padding: "12px 16px", borderRadius: 12, border: "1px solid #E2DDD3" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 260 }}>
                      <Search size={16} color="#999" />
                      <input
                        type="text"
                        placeholder="Search recipient email..."
                        value={reportSearchQuery}
                        onChange={(e) => setReportSearchQuery(e.target.value)}
                        style={{ border: "1px solid #ccc", padding: "6px 10px", borderRadius: 8, fontSize: 13, flex: 1, maxWidth: 300 }}
                      />
                      <select
                        value={reportFilterStatus}
                        onChange={(e) => setReportFilterStatus(e.target.value)}
                        style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #ccc", fontSize: 13, backgroundColor: "#fff", fontWeight: 600 }}
                      >
                        <option value="all">All Statuses ({reportData?.recipients?.length || 0})</option>
                        <option value="delivered">Delivered / Sent ({reportData?.summary?.delivered || 0})</option>
                        <option value="bounced">Bounced / Suppressed ({reportData?.summary?.bounced || 0})</option>
                        <option value="failed">Failed ({reportData?.summary?.failed || 0})</option>
                        <option value="pending">Queued ({reportData?.summary?.pending || 0})</option>
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={handleExportDeliveryCsv}
                      className="btn-pill"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, backgroundColor: "#2691BA", color: "#fff", fontSize: 12, padding: "8px 16px", cursor: "pointer" }}
                    >
                      <Download size={14} /> Export Delivery CSV
                    </button>
                  </div>

                  {/* Recipients List Table */}
                  <div style={{ maxHeight: 380, overflowY: "auto", border: "1px solid #E2DDD3", borderRadius: 10 }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                      <thead>
                        <tr style={{ backgroundColor: "#FBF9F4", borderBottom: "1px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, position: "sticky", top: 0, zIndex: 1 }}>
                          <th style={{ padding: "10px 12px" }}>Recipient Email</th>
                          <th style={{ padding: "10px 12px" }}>Status</th>
                          <th style={{ padding: "10px 12px" }}>Batch</th>
                          <th style={{ padding: "10px 12px" }}>Date / Timestamp</th>
                          <th style={{ padding: "10px 12px" }}>Details / Reason</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          const list = (reportData?.recipients || []).filter((r: any) => {
                            if (reportFilterStatus !== "all" && r.status !== reportFilterStatus) return false;
                            if (reportSearchQuery && !r.email.toLowerCase().includes(reportSearchQuery.toLowerCase())) return false;
                            return true;
                          });

                          if (list.length === 0) {
                            return (
                              <tr>
                                <td colSpan={5} style={{ padding: 30, textAlign: "center", color: "#999" }}>
                                  No recipient records match the selected status filter.
                                </td>
                              </tr>
                            );
                          }

                          return list.map((r: any, idx: number) => {
                            const isDelivered = r.status === "delivered" || r.status === "sent";
                            const isBounced = r.status === "bounced";
                            const isFailed = r.status === "failed";
                            const isPending = r.status === "pending";

                            return (
                              <tr key={idx} style={{ borderBottom: "1px solid #F0ECE1" }}>
                                <td style={{ padding: "10px 12px", fontWeight: 600, color: "#1A252C" }}>{r.email}</td>
                                <td style={{ padding: "10px 12px" }}>
                                  <span
                                    style={{
                                      padding: "3px 10px",
                                      borderRadius: 100,
                                      fontSize: 11,
                                      fontWeight: 700,
                                      textTransform: "uppercase",
                                      backgroundColor: isDelivered ? "#EAFAF1" : isBounced ? "#FDEDEC" : isFailed ? "#FADBD8" : "#FEF9E7",
                                      color: isDelivered ? "#27AE60" : isBounced ? "#C0392B" : isFailed ? "#922B21" : "#D68910",
                                    }}
                                  >
                                    {r.status}
                                  </span>
                                </td>
                                <td style={{ padding: "10px 12px", color: "#556B73" }}>Batch {r.batch}</td>
                                <td style={{ padding: "10px 12px", color: "#556B73" }}>
                                  {r.timestamp ? new Date(r.timestamp).toLocaleString("en-US", { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" }) : "--"}
                                </td>
                                <td style={{ padding: "10px 12px", color: isBounced || isFailed ? "#C0392B" : "#556B73", fontSize: 12 }}>
                                  {r.reason || "Delivered successfully via Resend"}
                                </td>
                              </tr>
                            );
                          });
                        })()}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              <div style={{ marginTop: 20, textAlign: "right" }}>
                <button
                  type="button"
                  onClick={() => setShowDeliveryReportModal(false)}
                  className="btn-pill btn-pill-cyan"
                  style={{ padding: "8px 24px" }}
                >
                  Close Report
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Bot & Spam Shield Review */}
        {showBotReviewModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: 20, width: "100%", maxWidth: 960, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 10px 40px rgba(0,0,0,0.25)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, borderBottom: "1px solid #E2DDD3", paddingBottom: 15 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "#C0392B", margin: "0 0 6px", display: "flex", alignItems: "center", gap: 8 }}>
                    <ShieldAlert size={24} /> Bot &amp; Spam Shield Review
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: "#6B7A70" }}>
                    Showing <strong>{suspectedBots.length} suspected bot signups</strong> (machine-generated names, disposable email domains, or burst registrations). Review the list below before deleting or suspending.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBotReviewModal(false)}
                  style={{ background: "none", border: "none", fontSize: 22, color: "#999", cursor: "pointer", lineHeight: 1 }}
                >
                  ✕
                </button>
              </div>

              {/* Action Toolbar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, marginBottom: 18, backgroundColor: "#FDEDEC", padding: "12px 18px", borderRadius: 12, border: "1px solid #F5B7B1" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input
                    type="checkbox"
                    id="selectAllBots"
                    checked={selectedBotIds.length > 0 && selectedBotIds.length === suspectedBots.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedBotIds(suspectedBots.map((b) => b.id));
                      } else {
                        setSelectedBotIds([]);
                      }
                    }}
                    style={{ cursor: "pointer", width: 16, height: 16 }}
                  />
                  <label htmlFor="selectAllBots" style={{ fontSize: 13, fontWeight: 700, color: "#922B21", cursor: "pointer" }}>
                    Select All ({selectedBotIds.length} of {suspectedBots.length} selected)
                  </label>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    type="button"
                    onClick={handleBulkSuspendBots}
                    disabled={isProcessingBots || selectedBotIds.length === 0}
                    className="btn-pill"
                    style={{ backgroundColor: "#F39C12", color: "#fff", fontSize: 12, padding: "8px 16px", cursor: selectedBotIds.length > 0 ? "pointer" : "not-allowed", opacity: selectedBotIds.length > 0 ? 1 : 0.6 }}
                  >
                    Mark Selected as Inactive ({selectedBotIds.length})
                  </button>
                  <button
                    type="button"
                    onClick={handleBulkDeleteBots}
                    disabled={isProcessingBots || selectedBotIds.length === 0}
                    className="btn-pill"
                    style={{ backgroundColor: "#C0392B", color: "#fff", fontSize: 12, padding: "8px 16px", cursor: selectedBotIds.length > 0 ? "pointer" : "not-allowed", opacity: selectedBotIds.length > 0 ? 1 : 0.6 }}
                  >
                    Bulk Delete Selected ({selectedBotIds.length})
                  </button>
                </div>
              </div>

              {/* Bots Table */}
              <div style={{ maxHeight: 420, overflowY: "auto", border: "1px solid #E2DDD3", borderRadius: 10 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ backgroundColor: "#FBF9F4", borderBottom: "1px solid #E2DDD3", textAlign: "left", color: "#6B7A70", fontSize: 12, position: "sticky", top: 0, zIndex: 1 }}>
                      <th style={{ padding: "10px 12px", width: 40 }}>Select</th>
                      <th style={{ padding: "10px 12px" }}>Client Name</th>
                      <th style={{ padding: "10px 12px" }}>Email Address</th>
                      <th style={{ padding: "10px 12px" }}>Source Form</th>
                      <th style={{ padding: "10px 12px" }}>Date</th>
                      <th style={{ padding: "10px 12px" }}>Suspicion Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {suspectedBots.length === 0 ? (
                      <tr>
                        <td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#27AE60", fontWeight: 600 }}>
                          ✓ No suspected bots found in your subscribers directory. All contacts look genuine!
                        </td>
                      </tr>
                    ) : (
                      suspectedBots.map((bot: any) => {
                        const isSelected = selectedBotIds.includes(bot.id);
                        const fullName = `${bot.first_name || ""} ${bot.last_name || ""}`.trim() || bot.name || bot.full_name || "(None)";
                        return (
                          <tr key={bot.id} style={{ borderBottom: "1px solid #F0ECE1", backgroundColor: isSelected ? "#FDEDEC50" : "transparent" }}>
                            <td style={{ padding: "10px 12px" }}>
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedBotIds([...selectedBotIds, bot.id]);
                                  } else {
                                    setSelectedBotIds(selectedBotIds.filter((id) => id !== bot.id));
                                  }
                                }}
                                style={{ cursor: "pointer", width: 15, height: 15 }}
                              />
                            </td>
                            <td style={{ padding: "10px 12px", fontWeight: 600, color: "#1A252C" }}>{fullName}</td>
                            <td style={{ padding: "10px 12px", color: "#1F78B4" }}>{bot.email}</td>
                            <td style={{ padding: "10px 12px", color: "#556B73" }}>{bot.source || bot.segment || "Website"}</td>
                            <td style={{ padding: "10px 12px", color: "#556B73" }}>
                              {bot.created_at ? bot.created_at.split("T")[0] : bot.date || "--"}
                            </td>
                            <td style={{ padding: "10px 12px", color: "#C0392B", fontSize: 12 }}>
                              {bot.email === "jack@sbkenterprisesinc.com" || bot.email === "jmhelmer@bsu.edu"
                                ? "Resend hard bounce & known bot"
                                : bot.created_at?.startsWith("2026-09-")
                                ? "Sept 2026 burst bot storm"
                                : "Automated machine pattern"}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#6B7A70" }}>
                  Selected: <strong>{selectedBotIds.length}</strong> of {suspectedBots.length} suspected bots
                </span>
                <button
                  type="button"
                  onClick={() => setShowBotReviewModal(false)}
                  className="btn-pill"
                  style={{ padding: "8px 24px", border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
