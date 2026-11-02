import React from 'react';
import {
  MapPin,
  ImageIcon,
  Upload,
  Trash2,
  RefreshCw,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { type CreateChallengePayload } from '../../../services/challengeService';
import {
  JHARKHAND_DISTRICTS,
  JHARKHAND_LOCATION_DATA,
  PROBLEM_CATEGORIES,
  URGENCY_LEVELS,
} from '../../../data/jharkhandData';

interface CitizenSubmitFormProps {
  formData: CreateChallengePayload;
  setFormData: React.Dispatch<React.SetStateAction<CreateChallengePayload>>;
  selectedImages: File[];
  setSelectedImages: React.Dispatch<React.SetStateAction<File[]>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
}

export const CitizenSubmitForm: React.FC<CitizenSubmitFormProps> = ({
  formData,
  setFormData,
  selectedImages,
  setSelectedImages,
  submitting,
  onSubmit,
  onReset,
}) => {
  // Image Selection Handler (Max 3, only images, max 5MB each)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);

    const validFiles: File[] = [];
    for (const file of newFiles) {
      if (!file.type.startsWith('image/')) {
        toast.error(`"${file.name}" is not an image file.`);
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`"${file.name}" exceeds 5MB size limit.`);
        continue;
      }
      validFiles.push(file);
    }

    setSelectedImages((prev) => {
      const combined = [...prev, ...validFiles];
      if (combined.length > 3) {
        toast.error('You can upload a maximum of 3 images.');
        return combined.slice(0, 3);
      }
      return combined;
    });

    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8">
      {/* Clean & Elegant Centered Header */}
      <div className="pb-6 mb-7 border-b border-gray-100 text-center">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Report a Community Problem
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-lg mx-auto leading-relaxed">
          Submit local societal challenges for official state validation and university research collaboration.
        </p>
      </div>

      <form onSubmit={onSubmit} className="max-w-3xl mx-auto space-y-5">
        {/* Problem Title */}
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            Problem Title / Subject <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Arsenic Contamination in Rural Handpumps / Solar Microgrid Required"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#1A3A6B] outline-none transition-all"
          />
        </div>

        {/* Category & Urgency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">
              Problem Domain <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#1A3A6B] outline-none cursor-pointer"
            >
              {PROBLEM_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name} — {cat.description}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">
              Urgency Level <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.urgency}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  urgency: e.target.value as 'critical' | 'high' | 'medium',
                })
              }
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#1A3A6B] outline-none cursor-pointer"
            >
              {URGENCY_LEVELS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label} Priority — {u.desc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Location Coordinates (Jharkhand Specific) */}
        <div className="bg-gray-50/80 p-4 rounded-xl border border-gray-200 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A3A6B] uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-[#FF6B00]" />
            Geographic Location (Jharkhand)
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                District <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.district}
                onChange={(e) => {
                  const newDistrict = e.target.value;
                  const blockMap = JHARKHAND_LOCATION_DATA[newDistrict] || {};
                  const blocks = Object.keys(blockMap);
                  const firstBlock = blocks[0] || '';
                  const villages = blockMap[firstBlock] || [];
                  const firstVillage = villages[0] || '';
                  setFormData((prev) => ({
                    ...prev,
                    district: newDistrict,
                    block: firstBlock,
                    village: firstVillage,
                  }));
                }}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:ring-2 focus:ring-[#1A3A6B] outline-none cursor-pointer"
              >
                {JHARKHAND_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                Block / Tehsil <span className="text-red-500">*</span>
              </label>
              <select
                value={
                  formData.block && (JHARKHAND_LOCATION_DATA[formData.district] || {})[formData.block]
                    ? formData.block
                    : Object.keys(JHARKHAND_LOCATION_DATA[formData.district] || {})[0] || ''
                }
                onChange={(e) => {
                  const newBlock = e.target.value;
                  const villages = (JHARKHAND_LOCATION_DATA[formData.district] || {})[newBlock] || [];
                  const firstVillage = villages[0] || '';
                  setFormData((prev) => ({
                    ...prev,
                    block: newBlock,
                    village: firstVillage,
                  }));
                }}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:ring-2 focus:ring-[#1A3A6B] outline-none cursor-pointer"
              >
                {Object.keys(JHARKHAND_LOCATION_DATA[formData.district] || {}).map((blk) => (
                  <option key={blk} value={blk}>
                    {blk}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                Village / Ward / PIN <span className="text-red-500">*</span>
              </label>
              <select
                value={
                  formData.village &&
                  ((JHARKHAND_LOCATION_DATA[formData.district] || {})[formData.block || ''] || []).includes(formData.village)
                    ? formData.village
                    : ((JHARKHAND_LOCATION_DATA[formData.district] || {})[formData.block || ''] || [])[0] || ''
                }
                onChange={(e) => {
                  const newVillage = e.target.value;
                  setFormData((prev) => ({
                    ...prev,
                    village: newVillage,
                  }));
                }}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:ring-2 focus:ring-[#1A3A6B] outline-none cursor-pointer"
              >
                {((JHARKHAND_LOCATION_DATA[formData.district] || {})[formData.block || ''] || []).map((vil) => (
                  <option key={vil} value={vil}>
                    {vil}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-xs font-bold text-gray-800">
              Detailed Problem Statement & Evidence <span className="text-red-500">*</span>
            </label>
            <span className="text-[11px] font-semibold text-gray-500">
              {(() => {
                const words = formData.description.trim()
                  ? formData.description.trim().split(/\s+/).length
                  : 0;
                return `${Math.max(0, 500 - words)} word(s) left`;
              })()}
            </span>
          </div>
          <textarea
            required
            rows={5}
            placeholder="Explain the problem in detail: What is happening? Who is affected? What technological intervention is needed from universities? (Up to 500 words)"
            value={formData.description}
            onChange={(e) => {
              const val = e.target.value;
              const words = val.trim() ? val.trim().split(/\s+/) : [];
              if (words.length > 500) {
                toast.error('Maximum limit of 500 words reached.');
                return;
              }
              setFormData({ ...formData, description: val });
            }}
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#1A3A6B] outline-none resize-y min-h-[110px] transition-all"
          />
        </div>

        {/* Photos & Evidence Upload (Cloudinary - Max 3 Images) */}
        <div className="bg-gray-50/90 p-4 rounded-xl border border-gray-200 text-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="font-bold text-gray-800 flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-[#FF6B00]" />
              <span>Attach Problem Images (Optional — Max 3 Images, 5MB each):</span>
            </label>
            <span className="text-[11px] text-gray-500 font-semibold">
              {selectedImages.length} / 3 images attached
            </span>
          </div>

          <div className="flex items-center gap-3">
            <label
              className={`px-3.5 py-2 rounded-lg border font-semibold inline-flex items-center gap-2 text-xs shadow-2xs transition-all ${
                selectedImages.length >= 3
                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  : 'bg-white hover:bg-gray-100 text-gray-800 border-gray-300 cursor-pointer'
              }`}
            >
              <Upload className="w-4 h-4 text-[#1A3A6B]" />
              <span>Choose Images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={selectedImages.length >= 3}
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
            <span className="text-[11px] text-gray-500">
              JPG, PNG, WEBP (Max 5MB per file)
            </span>
          </div>

          {/* Previews */}
          {selectedImages.length > 0 && (
            <div className="grid grid-cols-3 gap-3 pt-2">
              {selectedImages.map((file, idx) => {
                const objectUrl = URL.createObjectURL(file);
                return (
                  <div
                    key={idx}
                    className="relative group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-2xs aspect-video flex items-center justify-center"
                  >
                    <img
                      src={objectUrl}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 bg-red-600/90 hover:bg-red-700 text-white p-1 rounded-full shadow-xs cursor-pointer opacity-90 group-hover:opacity-100 transition-opacity"
                      title="Remove Image"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] px-1.5 py-0.5 truncate text-center">
                      {file.name}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onReset}
            disabled={submitting}
            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 rounded-lg cursor-pointer"
          >
            Reset Form
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#FF6B00] hover:bg-[#E55F00] text-white font-bold px-7 py-2.5 rounded-lg text-xs sm:text-sm shadow-sm hover:shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {submitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Submitting Problem...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Challenge</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
