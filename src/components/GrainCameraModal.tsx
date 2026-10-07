import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { t } from '../translations/i18n';
import { Camera, RefreshCw, Upload, Check, AlertCircle, X, Image as ImageIcon } from 'lucide-react';

interface GrainCameraModalProps {
  lotNumber: string;
  currentLang: Language;
  onSavePhoto: (photoDataUrl: string, capturedVia: 'DEVICE_CAMERA' | 'FILE_UPLOAD') => void;
  onClose: () => void;
}

export const GrainCameraModal: React.FC<GrainCameraModalProps> = ({
  lotNumber,
  currentLang,
  onSavePhoto,
  onClose
}) => {
  const [mode, setMode] = useState<'camera' | 'upload'>('camera');
  const [streamActive, setStreamActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (mode === 'camera' && !capturedImage) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [mode, capturedImage]);

  const startCamera = async () => {
    setErrorMsg(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Device camera is not supported in this browser. Please use standard file upload.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setStreamActive(true);
      }
    } catch (err: any) {
      console.warn("Camera access failed:", err);
      setErrorMsg(
        currentLang === 'mr'
          ? "कॅमेरा सुरू करता आला नाही (परवानगी नाकारली किंवा उपलब्ध नाही). कृपया 'फोटो अपलोड' पर्याय वापरा."
          : "Could not access device camera (permission denied or no camera device). Please use the 'File Upload' option."
      );
      setMode('upload');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setStreamActive(false);
    }
  };

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setCapturedImage(dataUrl);
      stopCamera();
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setMode('camera');
    startCamera();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/')) {
        setErrorMsg("Please select a valid image file (JPG, PNG).");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onSavePhoto(capturedImage, mode === 'camera' ? 'DEVICE_CAMERA' : 'FILE_UPLOAD');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-200">
        {/* Modal Header */}
        <div className="bg-emerald-950 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm sm:text-base">
              {currentLang === 'mr' ? "धान्याचा डिजिटल पुरावा फोटो" : "Grain Photographic Evidence Capture"}
            </h3>
            <span className="text-xs bg-emerald-800 text-amber-300 font-mono px-2 py-0.5 rounded">
              {lotNumber}
            </span>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-1 rounded-lg hover:bg-emerald-800 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Strict Legal Non-AI Disclaimer Notice */}
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-[11px] text-amber-900 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p>{t(currentLang, 'cameraEvidenceNotice')}</p>
        </div>

        {/* Tab switch between Live Camera and File Upload */}
        {!capturedImage && (
          <div className="flex border-b border-gray-200 bg-gray-50 text-xs font-semibold">
            <button
              onClick={() => {
                setMode('camera');
                startCamera();
              }}
              className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mode === 'camera'
                  ? 'border-b-2 border-emerald-700 text-emerald-900 bg-white'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{t(currentLang, 'deviceCamera')}</span>
            </button>
            <button
              onClick={() => {
                stopCamera();
                setMode('upload');
              }}
              className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mode === 'upload'
                  ? 'border-b-2 border-emerald-700 text-emerald-900 bg-white'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>{t(currentLang, 'uploadPhoto')}</span>
            </button>
          </div>
        )}

        {/* Viewport container */}
        <div className="p-4 bg-gray-900 flex flex-col items-center justify-center min-h-[320px] relative">
          {errorMsg && (
            <div className="bg-red-500/90 text-white text-xs p-3 rounded-lg max-w-sm text-center mb-3">
              {errorMsg}
            </div>
          )}

          {capturedImage ? (
            /* Preview of captured or selected image */
            <div className="relative w-full max-w-md rounded-xl overflow-hidden shadow-lg border-2 border-amber-400">
              <img
                src={capturedImage}
                alt="Grain sample evidence"
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-2 left-2 bg-emerald-900/90 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                {currentLang === 'mr' ? "फोटो पुरावा निश्चित" : "Evidence Sample Locked"}
              </div>
            </div>
          ) : mode === 'camera' ? (
            /* Live Camera stream */
            <div className="relative w-full max-w-md h-64 bg-black rounded-xl overflow-hidden flex items-center justify-center border border-gray-700">
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {/* Overlay crosshairs for centering the grain bag / sample plate */}
              <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-amber-400/40 m-6 rounded-lg flex items-center justify-center">
                <span className="text-[10px] text-amber-200/80 bg-black/50 px-2 py-1 rounded">
                  {currentLang === 'mr' ? "धान्याचा नमुना मध्यभागी ठेवा" : "Center grain sample in view"}
                </span>
              </div>
            </div>
          ) : (
            /* File Upload drag/click area */
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full max-w-md h-64 border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center p-6 text-gray-300 hover:border-amber-400 transition-colors cursor-pointer bg-gray-800/50"
            >
              <ImageIcon className="w-12 h-12 text-gray-400 mb-2" />
              <p className="text-xs font-semibold text-center text-gray-200">
                {currentLang === 'mr' ? "संगणक किंवा मोबाईलमधील फोटो निवडा" : "Click to browse grain photo from device"}
              </p>
              <p className="text-[10px] text-gray-500 mt-1">
                JPG, PNG, WebP (Max 15MB)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Modal Controls Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {t(currentLang, 'btnCancel')}
          </button>

          {capturedImage ? (
            <div className="flex items-center gap-2">
              <button
                onClick={handleRetake}
                className="flex items-center gap-1 px-3 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t(currentLang, 'retake')}</span>
              </button>
              <button
                onClick={handleConfirm}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{currentLang === 'mr' ? "हा फोटो जतन करा" : "Confirm & Attach to Lot"}</span>
              </button>
            </div>
          ) : mode === 'camera' ? (
            <button
              onClick={handleCapture}
              disabled={!streamActive}
              className="flex items-center gap-2 px-5 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-emerald-950 rounded-lg text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{t(currentLang, 'takePhoto')}</span>
            </button>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "फाईल निवडा" : "Browse Image"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
