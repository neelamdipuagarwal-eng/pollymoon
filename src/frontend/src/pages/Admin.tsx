import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Loader2,
  LogIn,
  LogOut,
  MessageSquare,
  Shield,
  StickyNote,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useAddInquiryNote,
  useInquiries,
  useIsAdmin,
  useUpdateInquiryStatus,
} from "../hooks/useBackend";
import type { Inquiry, InquiryStatus } from "../types";

// ─── Status config ────────────────────────────────────────────────────────────

type StatusConfig = {
  label: string;
  badgeClass: string;
  dotClass: string;
};

const STATUS_CONFIG: Record<InquiryStatus, StatusConfig> = {
  Pending: {
    label: "New",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    dotClass: "bg-blue-500",
  },
  Reviewed: {
    label: "Contacted",
    badgeClass: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dotClass: "bg-yellow-500",
  },
  Quoted: {
    label: "Quote Sent",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    dotClass: "bg-orange-500",
  },
  Closed: {
    label: "Resolved",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
    dotClass: "bg-green-500",
  },
};

const STATUS_OPTIONS: InquiryStatus[] = [
  "Pending",
  "Reviewed",
  "Quoted",
  "Closed",
];

// ─── Sample data ──────────────────────────────────────────────────────────────

const SAMPLE_INQUIRIES: Inquiry[] = [
  {
    id: "INQ-001",
    companyName: "Meridian Electrical Contractors",
    contactName: "David Chen",
    email: "d.chen@meridianelec.com",
    phone: "+1 (312) 555-0192",
    productInterest: "PollyWrap HV-20",
    message:
      "Looking for 500 rolls/month of black 19mm tape for commercial panel wiring. Need UL certification. Please quote FOB Chicago.",
    status: "Quoted",
    notes: [
      "Sent price sheet 2026-04-10",
      "Customer confirmed interest — waiting for PO",
    ],
    createdAt: BigInt(1712700000000),
    updatedAt: BigInt(1712800000000),
  },
  {
    id: "INQ-002",
    companyName: "Volta Manufacturing Inc.",
    contactName: "Sarah Park",
    email: "spark@voltamfg.com",
    phone: "+1 (408) 555-0381",
    productInterest: "PolyShield XR-5",
    message:
      "OEM requirement for UV-resistant tape for outdoor cable assemblies. Volume: ~2000 rolls/month. Need CSA and CE certs.",
    status: "Reviewed",
    notes: ["Requested TDS — sent 2026-04-15"],
    createdAt: BigInt(1712900000000),
    updatedAt: BigInt(1712950000000),
  },
  {
    id: "INQ-003",
    companyName: "GridWorks Utilities",
    contactName: "Tom Rivera",
    email: "t.rivera@gridworks.net",
    phone: "+1 (602) 555-0244",
    productInterest: "PollyFlex FR-15",
    message:
      "Need flame-retardant tape for substation maintenance crews. Mixed colors required. Please send samples first.",
    status: "Pending",
    notes: [],
    createdAt: BigInt(1713000000000),
    updatedAt: BigInt(1713000000000),
  },
  {
    id: "INQ-004",
    companyName: "Peak Infrastructure Ltd.",
    contactName: "Rachel Moss",
    email: "r.moss@peakinfra.co",
    phone: "+1 (720) 555-0098",
    productInterest: "PollyWrap HV-20",
    message:
      "Recurring annual contract needed for our field service teams. Looking at 3–4 SKUs, roughly 1200 rolls quarterly.",
    status: "Closed",
    notes: ["Contract signed 2026-04-01 — fulfilled"],
    createdAt: BigInt(1711800000000),
    updatedAt: BigInt(1712100000000),
  },
  {
    id: "INQ-005",
    companyName: "Sunstate Electrical Supply",
    contactName: "Marcus Webb",
    email: "m.webb@sunstateelec.com",
    phone: "+1 (480) 555-0317",
    productInterest: "PollyFlex FR-15",
    message:
      "Distributor inquiry. Interested in stocking your FR-15 line across 12 locations in Arizona. What are your distributor terms?",
    status: "Pending",
    notes: [],
    createdAt: BigInt(1713100000000),
    updatedAt: BigInt(1713100000000),
  },
];

// ─── Sort types ───────────────────────────────────────────────────────────────

type SortKey =
  | "id"
  | "contactName"
  | "companyName"
  | "productInterest"
  | "createdAt"
  | "status";
type SortDir = "asc" | "desc";

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  colorClass,
  icon: Icon,
  ocid,
}: {
  label: string;
  value: number;
  colorClass: string;
  icon: React.ElementType;
  ocid: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-lg px-5 py-4 flex items-center gap-4"
      data-ocid={ocid}
    >
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground leading-tight">
          {label}
        </p>
        <p className="font-display text-2xl font-bold text-foreground mt-0.5">
          {value}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Inquiry detail panel ─────────────────────────────────────────────────────

function InquiryDetail({
  inquiry,
  index,
}: { inquiry: Inquiry; index: number }) {
  const [noteText, setNoteText] = useState("");
  const updateStatus = useUpdateInquiryStatus();
  const addNote = useAddInquiryNote();

  const handleStatusChange = async (status: InquiryStatus) => {
    try {
      await updateStatus.mutateAsync({ id: inquiry.id, status });
      toast.success(`Status updated to ${STATUS_CONFIG[status].label}`);
    } catch {
      toast.error("Failed to update status. Please try again.");
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    try {
      await addNote.mutateAsync({ id: inquiry.id, note: noteText.trim() });
      toast.success("Note saved");
      setNoteText("");
    } catch {
      toast.error("Failed to save note. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="border-t border-border bg-muted/10 px-6 py-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
              Email
            </p>
            <a
              href={`mailto:${inquiry.email}`}
              className="text-primary hover:underline"
            >
              {inquiry.email}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
              Phone
            </p>
            <p className="text-foreground">{inquiry.phone || "—"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
              Product Interest
            </p>
            <p className="text-foreground">{inquiry.productInterest || "—"}</p>
          </div>
          <div className="sm:col-span-3">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
              Message
            </p>
            <p className="text-foreground leading-relaxed bg-card border border-border rounded-md px-3 py-2.5 text-sm">
              {inquiry.message}
            </p>
          </div>
        </div>

        {/* Internal notes */}
        {inquiry.notes.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <StickyNote className="w-3.5 h-3.5 text-muted-foreground" />
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Internal Notes
              </p>
            </div>
            <ul className="space-y-1.5">
              {inquiry.notes.map((note, ni) => (
                <li
                  key={note}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                  data-ocid={`admin.note_item.${index + 1}.${ni + 1}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Separator />

        {/* Actions */}
        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Update Status
            </p>
            <Select
              value={inquiry.status}
              onValueChange={(v) => handleStatusChange(v as InquiryStatus)}
            >
              <SelectTrigger
                className="w-40 h-8 text-xs"
                data-ocid={`admin.status_select.${index + 1}`}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s} className="text-xs">
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${STATUS_CONFIG[s].dotClass}`}
                      />
                      {STATUS_CONFIG[s].label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-56 space-y-1.5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Add Internal Note
            </p>
            <div className="flex gap-2">
              <Textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="e.g. Sent samples on Apr 20..."
                rows={1}
                className="text-xs resize-none h-8 py-1.5 min-w-0"
                data-ocid={`admin.note_textarea.${index + 1}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleAddNote();
                  }
                }}
              />
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 h-8"
                onClick={handleAddNote}
                disabled={!noteText.trim() || addNote.isPending}
                data-ocid={`admin.add_note_button.${index + 1}`}
              >
                {addNote.isPending ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Inquiry table row ────────────────────────────────────────────────────────

function InquiryRow({
  inquiry,
  index,
  isExpanded,
  onToggle,
}: {
  inquiry: Inquiry;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const config = STATUS_CONFIG[inquiry.status];
  const date = new Date(Number(inquiry.createdAt)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      className={`border border-border rounded-lg bg-card overflow-hidden transition-shadow duration-200 ${isExpanded ? "shadow-elevated" : "hover:shadow-subtle"}`}
      data-ocid={`admin.inquiry_card.${index + 1}`}
    >
      <button
        type="button"
        className="w-full text-left px-5 py-0 hover:bg-muted/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onToggle}
        aria-expanded={isExpanded}
        data-ocid={`admin.inquiry_expand_button.${index + 1}`}
      >
        {/* Table-style row */}
        <div className="grid grid-cols-[80px_1fr_1fr_1fr_96px_96px_32px] items-center gap-3 py-3.5 text-sm min-w-0">
          <span className="font-mono text-xs text-muted-foreground truncate">
            {inquiry.id}
          </span>
          <span className="font-medium text-foreground truncate">
            {inquiry.contactName}
          </span>
          <span className="text-foreground truncate">
            {inquiry.companyName}
          </span>
          <span className="text-muted-foreground truncate">
            {inquiry.productInterest || "—"}
          </span>
          <span className="text-muted-foreground text-xs">{date}</span>
          <span>
            <Badge
              variant="outline"
              className={`text-xs ${config.badgeClass}`}
              data-ocid={`admin.status_badge.${index + 1}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${config.dotClass} mr-1.5`}
              />
              {config.label}
            </Badge>
          </span>
          <span className="flex items-center justify-center">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </span>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && <InquiryDetail inquiry={inquiry} index={index} />}
      </AnimatePresence>
    </div>
  );
}

// ─── Sort header button ───────────────────────────────────────────────────────

function SortButton({
  label,
  sortKey,
  currentKey,
  currentDir,
  onSort,
}: {
  label: string;
  sortKey: SortKey;
  currentKey: SortKey;
  currentDir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  const active = currentKey === sortKey;
  return (
    <button
      type="button"
      className="flex items-center gap-1 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      onClick={() => onSort(sortKey)}
      data-ocid={`admin.sort_${sortKey}`}
    >
      {label}
      {active ? (
        currentDir === "asc" ? (
          <ChevronUp className="w-3 h-3" />
        ) : (
          <ChevronDown className="w-3 h-3" />
        )
      ) : (
        <ArrowUpDown className="w-3 h-3 opacity-40" />
      )}
    </button>
  );
}

// ─── Login screen ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background"
      data-ocid="admin.login_section"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="bg-card border border-border rounded-xl p-10 text-center max-w-sm w-full mx-4 shadow-elevated"
      >
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
          <Shield className="w-7 h-7 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-2">
          Admin Access
        </h1>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          Sign in with Internet Identity to access the Pollymoon admin dashboard
          and manage customer inquiries.
        </p>
        <Button
          onClick={onLogin}
          className="w-full gap-2"
          data-ocid="admin.login_button"
        >
          <LogIn className="w-4 h-4" />
          Sign In with Internet Identity
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Main admin component ─────────────────────────────────────────────────────

export function Admin() {
  const { loginStatus, login, clear, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: backendInquiries, isLoading: inquiriesLoading } =
    useInquiries();

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const inquiries =
    backendInquiries && backendInquiries.length > 0
      ? backendInquiries
      : SAMPLE_INQUIRIES;

  const principalShort = identity
    ? `${identity.getPrincipal().toText().slice(0, 20)}…`
    : null;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedInquiries = useMemo(() => {
    return [...inquiries].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "createdAt") {
        cmp = Number(a.createdAt) - Number(b.createdAt);
      } else if (sortKey === "status") {
        cmp = a.status.localeCompare(b.status);
      } else if (sortKey === "id") {
        cmp = a.id.localeCompare(b.id);
      } else if (sortKey === "contactName") {
        cmp = a.contactName.localeCompare(b.contactName);
      } else if (sortKey === "companyName") {
        cmp = a.companyName.localeCompare(b.companyName);
      } else if (sortKey === "productInterest") {
        cmp = (a.productInterest || "").localeCompare(b.productInterest || "");
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [inquiries, sortKey, sortDir]);

  const counts = useMemo(
    () => ({
      total: inquiries.length,
      new: inquiries.filter((i) => i.status === "Pending").length,
      inProgress: inquiries.filter(
        (i) => i.status === "Reviewed" || i.status === "Quoted",
      ).length,
      resolved: inquiries.filter((i) => i.status === "Closed").length,
    }),
    [inquiries],
  );

  // ── Not logged in ─────────────────────────────────────────────────────────
  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => login()} />;
  }

  // ── Checking admin status ─────────────────────────────────────────────────
  if (adminLoading) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[50vh] gap-3"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        <p className="text-muted-foreground text-sm">Verifying access…</p>
      </div>
    );
  }

  // ── Not an admin ──────────────────────────────────────────────────────────
  if (isAdmin === false) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center bg-background"
        data-ocid="admin.unauthorized_section"
      >
        <div className="bg-card border border-border rounded-xl p-10 text-center max-w-sm w-full mx-4 shadow-elevated">
          <Shield className="w-10 h-10 text-destructive mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            Access Denied
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Your identity is not authorized to access this area.
          </p>
          <Button
            variant="outline"
            onClick={() => clear()}
            className="gap-2"
            data-ocid="admin.sign_out_button"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────
  return (
    <div data-ocid="admin.page">
      {/* Dashboard header */}
      <section className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground leading-tight">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Manage customer inquiries and quote requests
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {principalShort && (
                <div className="hidden sm:flex items-center gap-2 bg-muted/50 border border-border rounded-md px-3 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="font-mono text-xs text-muted-foreground truncate max-w-44">
                    {principalShort}
                  </span>
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => clear()}
                className="gap-2 text-xs"
                data-ocid="admin.sign_out_button"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/30 border-b border-border py-5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              label="Total Inquiries"
              value={counts.total}
              colorClass="bg-primary/10 text-primary"
              icon={MessageSquare}
              ocid="admin.stats.total"
            />
            <StatCard
              label="New"
              value={counts.new}
              colorClass="bg-blue-100 text-blue-600"
              icon={TrendingUp}
              ocid="admin.stats.new"
            />
            <StatCard
              label="In Progress"
              value={counts.inProgress}
              colorClass="bg-orange-100 text-orange-600"
              icon={ClipboardList}
              ocid="admin.stats.in_progress"
            />
            <StatCard
              label="Resolved"
              value={counts.resolved}
              colorClass="bg-green-100 text-green-600"
              icon={Shield}
              ocid="admin.stats.resolved"
            />
          </div>
        </div>
      </section>

      {/* Inquiry list */}
      <section className="bg-background py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-[80px_1fr_1fr_1fr_96px_96px_32px] gap-3 px-5 pb-2 mb-1">
            <SortButton
              label="ID"
              sortKey="id"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <SortButton
              label="Name"
              sortKey="contactName"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <SortButton
              label="Company"
              sortKey="companyName"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <SortButton
              label="Product"
              sortKey="productInterest"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <SortButton
              label="Date"
              sortKey="createdAt"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <SortButton
              label="Status"
              sortKey="status"
              currentKey={sortKey}
              currentDir={sortDir}
              onSort={handleSort}
            />
            <span />
          </div>

          {inquiriesLoading ? (
            <div
              className="space-y-2"
              data-ocid="admin.inquiries_loading_state"
            >
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : sortedInquiries.length === 0 ? (
            <div
              className="text-center py-20 bg-card border border-border rounded-lg"
              data-ocid="admin.inquiries_empty_state"
            >
              <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-medium text-foreground mb-1">
                No inquiries yet
              </p>
              <p className="text-sm text-muted-foreground">
                Customer inquiries will appear here once they submit the contact
                form.
              </p>
            </div>
          ) : (
            <ScrollArea className="w-full">
              <div
                className="space-y-2 min-w-[640px]"
                data-ocid="admin.inquiries_list"
              >
                {sortedInquiries.map((inquiry, i) => (
                  <InquiryRow
                    key={inquiry.id}
                    inquiry={inquiry}
                    index={i}
                    isExpanded={expandedId === inquiry.id}
                    onToggle={() =>
                      setExpandedId((prev) =>
                        prev === inquiry.id ? null : inquiry.id,
                      )
                    }
                  />
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </section>
    </div>
  );
}
