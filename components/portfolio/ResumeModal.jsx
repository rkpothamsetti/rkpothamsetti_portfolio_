import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Download, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeContext";
import { toast } from "sonner";

const RESUME_PDF_PATH = "/resume/Radha_Krishna_Resume.pdf";

export default function ResumeModal({ isOpen, onClose }) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl h-[88vh] flex flex-col rounded-3xl ${theme.bgSecondary} border ${theme.surfaceBorder} shadow-2xl overflow-hidden text-slate-200`}
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-r ${theme.gradientBadge} text-white`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Pothamsetti Radha Krishna — Resume</h3>
                  <p className={`text-xs ${theme.accentText}`}>AI Engineer & Final-Year B.Tech, NIT Durgapur</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  asChild
                  className="bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 px-3.5 py-2 rounded-xl"
                >
                  <a href={RESUME_PDF_PATH} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-1.5" />
                    Open Tab
                  </a>
                </Button>
                <Button
                  asChild
                  className={`bg-gradient-to-r ${theme.gradientBtn} text-white px-4 py-2 rounded-xl`}
                >
                  <a
                    href={RESUME_PDF_PATH}
                    download="Pothamsetti_Radha_Krishna_Resume.pdf"
                    onClick={() => toast.success("Downloading Pothamsetti_Radha_Krishna_Resume.pdf")}
                  >
                    <Download className="w-4 h-4 mr-1.5" />
                    Download PDF
                  </a>
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-1 bg-slate-950/80 relative">
              <iframe
                src={`${RESUME_PDF_PATH}#view=FitH`}
                title="Pothamsetti Radha Krishna Resume PDF"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
