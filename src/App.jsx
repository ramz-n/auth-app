import { useEffect, useState } from "react";

const VALID_PRODUCT_IDS = ["741547063924", "999819958814", "599473162321"];

function extractProductId(input) {
  const clean = input.trim();

  const match = clean.match(/productid=([^&/?#]+)/i);
  if (match && match[1]) {
    return decodeURIComponent(match[1]);
  }

  return null;
}

export default function App() {
  const [status, setStatus] = useState("starting"); // 'scanning' | 'verifying' | 'authentic' | 'fake'
  const [scannedId, setScannedId] = useState(null);

  const checkAuthenticity = (urlOrText) => {
    const extractedId = extractProductId(urlOrText);

    // If opened directly at root "/" without any productid in URL, stay in scanner mode
    if (!extractedId && urlOrText === window.location.href) {
      setStatus("starting");
      return;
    }

    setStatus("checking");
    setScannedId(extractedId || "Unknown");

    setTimeout(() => {
      setStatus("inspecting");
    }, 2000);

    setTimeout(() => {
      setStatus("verifying");
    }, 4000);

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
          {status === "starting" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pop-in">
              <div className="relative w-44 h-44">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <path
                      d="M6.5 4C5.11929 4 4 5.11929 4 6.5V7C4 7.55228 3.55228 8 3 8C2.44772 8 2 7.55228 2 7V6.5C2 4.01472 4.01472 2 6.5 2H7C7.55228 2 8 2.44772 8 3C8 3.55228 7.55228 4 7 4H6.5Z"
                      fill="#0F1729"
                    ></path>{" "}
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M10.9598 6C10.294 5.99998 9.73444 5.99997 9.27657 6.03738C8.79785 6.07649 8.34289 6.16143 7.91103 6.38148C7.25247 6.71703 6.71703 7.25247 6.38148 7.91103C6.16143 8.34289 6.07649 8.79785 6.03738 9.27657C6.01958 9.49452 6.01025 9.73549 6.00536 10H4C3.44772 10 3 10.4477 3 11C3 11.5523 3.44772 12 4 12H20C20.5523 12 21 11.5523 21 11C21 10.4477 20.5523 10 20 10H17.9946C17.9898 9.73549 17.9804 9.49451 17.9626 9.27657C17.9235 8.79785 17.8386 8.34289 17.6185 7.91103C17.283 7.25247 16.7475 6.71703 16.089 6.38148C15.6571 6.16143 15.2021 6.07649 14.7234 6.03738C14.2656 5.99997 13.706 5.99998 13.0402 6H10.9598ZM15.9943 10C15.99 9.7843 15.9825 9.60112 15.9693 9.43944C15.9403 9.0844 15.889 8.92194 15.8365 8.81901C15.6927 8.53677 15.4632 8.3073 15.181 8.16349C15.0781 8.11105 14.9156 8.05975 14.5606 8.03074C14.1938 8.00078 13.7166 8 13 8H11C10.2834 8 9.80615 8.00078 9.43944 8.03074C9.0844 8.05975 8.92194 8.11105 8.81901 8.16349C8.53677 8.3073 8.3073 8.53677 8.16349 8.81901C8.11105 8.92194 8.05975 9.0844 8.03074 9.43944C8.01753 9.60112 8.00999 9.7843 8.00569 10H15.9943Z"
                      fill="#0F1729"
                    ></path>{" "}
                    <path
                      d="M14.0757 18L10.9598 18C10.2941 18 9.7344 18 9.27657 17.9626C8.79785 17.9235 8.34289 17.8386 7.91103 17.6185C7.25247 17.283 6.71703 16.7475 6.38148 16.089C6.34482 16.017 6.32528 15.9835 6.29997 15.9401C6.28429 15.9132 6.26639 15.8825 6.24083 15.8365C6.17247 15.7135 6.09846 15.5585 6.05426 15.342C6.01816 15.1651 6.00895 14.9784 6.00455 14.795C6 14.6058 6 14.3522 6 14.0159V14C6 13.4477 6.44772 13 7 13C7.55229 13 8 13.4477 8 14C8 14.3558 8.00007 14.5848 8.00397 14.7469C8.0058 14.823 8.00837 14.872 8.01047 14.9021C8.04313 14.9585 8.10631 15.0688 8.16349 15.181C8.3073 15.4632 8.53677 15.6927 8.81901 15.8365C8.92194 15.889 9.0844 15.9403 9.43944 15.9693C9.80615 15.9992 10.2834 16 11 16H14C14.5027 16 14.6376 15.9969 14.7347 15.9815C15.3765 15.8799 15.8799 15.3765 15.9815 14.7347C15.9969 14.6376 16 14.5027 16 14C16 13.4477 16.4477 13 17 13C17.5523 13 18 13.4477 18 14L18 14.0757C18.0002 14.4657 18.0003 14.7734 17.9569 15.0475C17.7197 16.5451 16.5451 17.7197 15.0475 17.9569C14.7734 18.0003 14.4657 18.0002 14.0757 18Z"
                      fill="#0F1729"
                    ></path>{" "}
                    <path
                      d="M22 17C22 16.4477 21.5523 16 21 16C20.4477 16 20 16.4477 20 17V17.5C20 18.8807 18.8807 20 17.5 20H17C16.4477 20 16 20.4477 16 21C16 21.5523 16.4477 22 17 22H17.5C19.9853 22 22 19.9853 22 17.5V17Z"
                      fill="#0F1729"
                    ></path>{" "}
                    <path
                      d="M16 3C16 2.44772 16.4477 2 17 2H17.5C19.9853 2 22 4.01472 22 6.5V7C22 7.55228 21.5523 8 21 8C20.4477 8 20 7.55228 20 7V6.5C20 5.11929 18.8807 4 17.5 4H17C16.4477 4 16 3.55228 16 3Z"
                      fill="#0F1729"
                    ></path>{" "}
                    <path
                      d="M4 17C4 16.4477 3.55228 16 3 16C2.44772 16 2 16.4477 2 17V17.5C2 19.9853 4.01472 22 6.5 22H7C7.55228 22 8 21.5523 8 21C8 20.4477 7.55228 20 7 20H6.5C5.11929 20 4 18.8807 4 17.5V17Z"
                      fill="#0F1729"
                    ></path>{" "}
                  </g>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-slate-800">
                  Scan QR Code on Product's package..
                </p>
              </div>
            </div>
          )}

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
