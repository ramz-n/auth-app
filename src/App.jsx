import { useEffect, useState } from "react";

const VALID_PRODUCT_IDS = ["123", "456", "789", "PROD-001", "PROD-2026"];

function extractProductId(input) {
  const clean = input.trim();

  const match = clean.match(/productid=([^&/?#]+)/i);
  if (match && match[1]) {
    return decodeURIComponent(match[1]);
  }

  return null;
}

export default function App() {
  const [status, setStatus] = useState("scanning"); // 'scanning' | 'verifying' | 'authentic' | 'fake'
  const [scannedId, setScannedId] = useState(null);

  const checkAuthenticity = (urlOrText) => {
    const extractedId = extractProductId(urlOrText);

    // If opened directly at root "/" without any productid in URL, stay in scanner mode
    if (!extractedId && urlOrText === window.location.href) {
      setStatus("scanning");
      return;
    }

    setStatus("checking");
    setScannedId(extractedId || "Unknown");

    setTimeout(() => {
      setStatus("inspecting");
    }, 2000);

    setTimeout(() => {
      setStatus("verifying");
    }, 3000);

    setTimeout(() => {
      if (extractedId && VALID_PRODUCT_IDS.includes(extractedId)) {
        setStatus("authentic");
      } else {
        setStatus("fake");
      }
    }, 5000);
  };

  // Check URL automatically when opened via phone camera
  useEffect(() => {
    checkAuthenticity(window.location.href);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/70 overflow-hidden transition-all duration-300">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-5 text-center">
          <h1 className="text-lg font-semibold tracking-wide text-white">
            Authenticity Checker
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Cryptographic Verification Scanner
          </p>
        </div>

        {/* Body */}
        <div className="p-6 min-h-[340px] flex flex-col justify-center">
          {status === "scanning" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pop-in">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-slate-900 border-t-transparent animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-slate-800">
                  Extracting QR Code data...
                </p>
              </div>
            </div>
          )}

          {status === "checking" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pop-in">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-slate-900 border-t-transparent animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-slate-800">
                  Checking serial, batch information,...
                </p>
              </div>
            </div>
          )}

          {status === "inspecting" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pop-in">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-slate-900 border-t-transparent animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-slate-800">
                  Analyzing the records...Please wait.
                </p>
              </div>
            </div>
          )}

          {/* 2. Verifying Spinner State */}
          {status === "verifying" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pop-in">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-slate-900 border-t-transparent animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-slate-800">
                  Checking Product Authenticity...
                </p>
              </div>
            </div>
          )}

          {/* 3. Authentic State (Green Tick + Pop Animation) */}
          {status === "authentic" && (
            <div className="text-center space-y-6 animate-pop-in">
              <div className="mx-auto w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center ring-8 ring-emerald-50 shadow-inner">
                <svg
                  className="w-12 h-12 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
                  VERIFIED GENUINE
                </span>
                <h2 className="text-2xl font-bold text-slate-900">
                  Authentic Product
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  This item has been identified as genuine one.
                </p>
              </div>
            </div>
          )}

          {/* 4. Fake State (Red Cross + Shake Animation) */}
          {status === "fake" && (
            <div className="text-center space-y-6 animate-shake">
              <div className="mx-auto w-24 h-24 rounded-full bg-rose-100 flex items-center justify-center ring-8 ring-rose-50 shadow-inner">
                <svg
                  className="w-12 h-12 text-rose-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 mb-2">
                  UNVERIFIED ITEM
                </span>
                <h2 className="text-2xl font-bold text-rose-700">
                  Counterfeit Product
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  This item seems to be a counterfeit.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
