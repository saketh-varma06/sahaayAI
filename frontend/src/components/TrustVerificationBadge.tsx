import React from 'react';
import { ShieldCheck, ExternalLink, AlertCircle } from 'lucide-react';

interface Props {
  source?: string;
  confidence?: string;
  verificationStatus?: string;
  applicationUrl?: string;
}

export const TrustVerificationBadge: React.FC<Props> = ({
  source = "Telangana ePASS Gazette / National Scholarship Portal",
  confidence = "High (Verified Ground Truth)",
  verificationStatus = "Verified Official Scheme",
  applicationUrl
}) => {
  return (
    <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-xs space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span className="font-semibold text-slate-800">Grounding & Source Verification</span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          {verificationStatus}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
        <div>
          <span className="text-slate-400 block font-medium">Source:</span>
          <span className="text-slate-700 font-medium break-words">{source}</span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">Confidence Rating:</span>
          <span className="text-slate-800 font-semibold">{confidence}</span>
        </div>
      </div>

      {applicationUrl && (
        <div className="pt-1">
          <a
            href={applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-brand-600 hover:text-brand-700 font-medium text-[11px]"
          >
            <span>Official Portal Link</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      <div className="pt-1 border-t border-slate-200/80 flex items-start space-x-1.5 text-[10px] text-slate-500">
        <AlertCircle className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
        <span>Always verify eligibility guidelines, fee structures, and deadlines on the official government/foundation portal before submitting.</span>
      </div>
    </div>
  );
};
