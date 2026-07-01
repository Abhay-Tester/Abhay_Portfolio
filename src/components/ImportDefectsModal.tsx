import { useState, useRef } from "react";
import { X, UploadCloud, FileText, Check, AlertCircle, Copy, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Issue {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "open" | "in-progress" | "resolved" | "verified";
  module: "Booking Engine" | "Payment Gateway" | "UI / Layout" | "User Session" | "Database Layer" | "API Gate";
  detectedDate: string;
  reproducible: "100%" | "intermittent" | "hard-to-reproduce";
  steps: string[];
  expected: string;
  actual: string;
  locatorHint?: string;
  apiRoute?: string;
}

interface ImportDefectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (newIssues: Issue[]) => void;
  onGenerateMore: (count: number) => void;
}

export default function ImportDefectsModal({ isOpen, onClose, onImport, onGenerateMore }: ImportDefectsModalProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload");
  const [pasteData, setPasteData] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleCSV = `id,title,severity,status,module,detectedDate,reproducible,expected,actual
BUG-9991,Auth gateway handshake fails on slow connection,high,open,API Gate,2026-06-30,intermittent,Gateway handles retry automatically,Handshake times out causing blank page
BUG-9992,Mobile view seat selector overflow,medium,in-progress,UI / Layout,2026-06-29,100%,Grid scales within screen bounds,Seat columns shift under container layout`;

  const copySample = () => {
    navigator.clipboard.writeText(sampleCSV);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parseCSV = (text: string): Issue[] => {
    const lines = text.split("\n").map(line => line.trim()).filter(Boolean);
    if (lines.length < 2) {
      throw new Error("CSV must contain a header row and at least one data row.");
    }

    // Rough header matching
    const headers = lines[0].toLowerCase().split(",").map(h => h.trim());
    const result: Issue[] = [];

    const allowedSeverities = ["critical", "high", "medium", "low"];
    const allowedStatuses = ["open", "in-progress", "resolved", "verified"];
    const allowedModules = ["Booking Engine", "Payment Gateway", "UI / Layout", "User Session", "Database Layer", "API Gate"];

    for (let i = 1; i < lines.length; i++) {
      const currentline = lines[i].split(",").map(cell => cell.trim());
      if (currentline.length < 3) continue;

      const issueObj: any = {};
      headers.forEach((header, index) => {
        issueObj[header] = currentline[index] || "";
      });

      // Map values and sanitize with fallback defaults
      const id = issueObj.id || `BUG-IMP-${Math.floor(Math.random() * 90000 + 10000)}`;
      const title = issueObj.title || "Imported Defect Log";
      
      let severity: any = issueObj.severity?.toLowerCase();
      if (!allowedSeverities.includes(severity)) severity = "medium";

      let status: any = issueObj.status?.toLowerCase();
      if (!allowedStatuses.includes(status)) status = "open";

      let moduleName: any = issueObj.module;
      // Soft match module
      const matchedModule = allowedModules.find(m => m.toLowerCase() === moduleName?.toLowerCase());
      const finalModule = matchedModule || "UI / Layout";

      const detectedDate = issueObj.detecteddate || new Date().toISOString().split("T")[0];
      
      let reproducible: any = issueObj.reproducible || "100%";
      if (!["100%", "intermittent", "hard-to-reproduce"].includes(reproducible)) {
        reproducible = "100%";
      }

      const expected = issueObj.expected || "The system operates in accordance with requirements.";
      const actual = issueObj.actual || "Unspecified defect behavior observed.";

      result.push({
        id,
        title,
        severity,
        status,
        module: finalModule as any,
        detectedDate,
        reproducible,
        steps: ["Initialize the target test environment suite.", "Observe system execution and assert logs."],
        expected,
        actual
      });
    }

    return result;
  };

  const parseJSON = (text: string): Issue[] => {
    const parsed = JSON.parse(text);
    const array = Array.isArray(parsed) ? parsed : [parsed];
    const allowedSeverities = ["critical", "high", "medium", "low"];
    const allowedStatuses = ["open", "in-progress", "resolved", "verified"];

    return array.map((item: any, idx) => {
      let severity = item.severity?.toLowerCase();
      if (!allowedSeverities.includes(severity)) severity = "medium";

      let status = item.status?.toLowerCase();
      if (!allowedStatuses.includes(status)) status = "open";

      return {
        id: item.id || `BUG-IMP-${Math.floor(Math.random() * 90000 + 10000 + idx)}`,
        title: item.title || "Imported JSON Defect",
        severity: severity as any,
        status: status as any,
        module: item.module || "Booking Engine",
        detectedDate: item.detectedDate || new Date().toISOString().split("T")[0],
        reproducible: item.reproducible || "100%",
        steps: Array.isArray(item.steps) ? item.steps : ["Replicate target settings and log inputs."],
        expected: item.expected || "Expected standard verification pass.",
        actual: item.actual || "Actual discrepancy encountered."
      };
    });
  };

  const handleProcessText = (text: string) => {
    try {
      const trimmed = text.trim();
      let imported: Issue[] = [];

      if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
        imported = parseJSON(trimmed);
      } else {
        imported = parseCSV(trimmed);
      }

      if (imported.length === 0) {
        throw new Error("No valid records could be parsed.");
      }

      onImport(imported);
      setFeedback({
        type: "success",
        message: `Successfully imported ${imported.length} new defects into your active database!`
      });
      setPasteData("");
      setTimeout(() => {
        setFeedback(null);
        onClose();
      }, 1500);
    } catch (err: any) {
      setFeedback({
        type: "error",
        message: `Parsing Failed: ${err.message || "Invalid format."}`
      });
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      handleProcessText(text);
    };
    reader.onerror = () => {
      setFeedback({ type: "error", message: "Failed to read the uploaded file." });
    };
    reader.readAsText(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          ></motion.div>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl text-left overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

            {/* Title */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <UploadCloud size={16} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-white">Import Custom Defects</h3>
                  <p className="text-[10px] font-mono text-slate-400">Expand Abhay's Defect database with custom logs</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Importer tabs */}
            <div className="flex gap-2 mb-4 bg-slate-950 p-1 rounded-xl shrink-0 select-none">
              <button
                onClick={() => { setActiveTab("upload"); setFeedback(null); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer ${activeTab === "upload" ? "bg-indigo-500 text-white" : "text-slate-400 hover:text-white"}`}
              >
                Drag & Drop File
              </button>
              <button
                onClick={() => { setActiveTab("paste"); setFeedback(null); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer ${activeTab === "paste" ? "bg-indigo-500 text-white" : "text-slate-400 hover:text-white"}`}
              >
                Copy & Paste Text
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4">
              {activeTab === "upload" ? (
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${dragActive ? "border-indigo-500 bg-indigo-500/5 scale-98" : "border-white/10 hover:border-white/25 bg-slate-950/30"}`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".json,.csv,.txt"
                    className="hidden"
                  />
                  <UploadCloud size={32} className={`mx-auto mb-3 transition-colors ${dragActive ? "text-indigo-400" : "text-slate-500"}`} />
                  <p className="text-xs font-bold text-white mb-1">Drag and drop your file here</p>
                  <p className="text-[11px] text-slate-400 mb-2">Supports .json or .csv (plain text format)</p>
                  <span className="inline-block px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-mono text-slate-300 transition-colors">
                    Browse File System
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    value={pasteData}
                    onChange={(e) => setPasteData(e.target.value)}
                    placeholder={`Paste CSV strings or JSON array here... \nExample: \nid,title,severity,status,module...`}
                    rows={6}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-white/5 text-xs font-mono text-white focus:outline-none focus:border-indigo-500/30 resize-none"
                  ></textarea>

                  <button
                    onClick={() => handleProcessText(pasteData)}
                    disabled={!pasteData.trim()}
                    className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white font-mono text-xs font-bold uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    Parse Paste Records
                  </button>
                </div>
              )}

              {/* Sample Preview Box */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase text-indigo-400 font-bold flex items-center gap-1">
                    <FileText size={10} /> CSV Format reference
                  </span>
                  <button
                    onClick={copySample}
                    className="flex items-center gap-1 font-mono text-[9px] text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Copy size={10} />
                    <span>{copied ? "Copied" : "Copy Sample"}</span>
                  </button>
                </div>
                <code className="block text-[9px] font-mono text-slate-500 overflow-x-auto whitespace-pre leading-relaxed select-all">
                  {sampleCSV}
                </code>
              </div>

              {/* Stress testing options */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-brand-blue/5 to-brand-purple/5 border border-indigo-500/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-0.5 text-left">
                  <span className="block font-mono text-[9px] uppercase text-slate-400 font-bold">QA Load/Stress Tester</span>
                  <p className="text-[10px] text-slate-400 leading-normal">Stress-test the DOM rendering and React filters with more bulk data</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => {
                      onGenerateMore(1000);
                      setFeedback({ type: "success", message: "Successfully queued and rendered 1,000 extra records!" });
                      setTimeout(() => { setFeedback(null); onClose(); }, 1200);
                    }}
                    className="px-2.5 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/25 border border-indigo-500/20 rounded-md text-[10px] font-mono font-bold text-indigo-400 cursor-pointer transition-all"
                  >
                    +1,000 Items
                  </button>
                  <button
                    onClick={() => {
                      onGenerateMore(10000);
                      setFeedback({ type: "success", message: "Successfully queued and rendered 10,000 extra records!" });
                      setTimeout(() => { setFeedback(null); onClose(); }, 1200);
                    }}
                    className="px-2.5 py-1.5 bg-brand-purple/10 hover:bg-brand-purple/25 border border-brand-purple/20 rounded-md text-[10px] font-mono font-bold text-brand-purple cursor-pointer transition-all"
                  >
                    +10,000 Items
                  </button>
                </div>
              </div>

              {/* Feedback Banner */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className={`p-3 rounded-xl flex items-start gap-2 text-xs font-mono border ${feedback.type === "success" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}
                  >
                    {feedback.type === "success" ? <Check size={14} className="shrink-0 mt-0.5" /> : <AlertCircle size={14} className="shrink-0 mt-0.5" />}
                    <span>{feedback.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
