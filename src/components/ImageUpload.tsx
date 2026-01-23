import React from "react";

export type UploadedImage = {
  id: string;
  file: File;
  preview: string;
  type: string;
};

type ImageUploadProps = {
  imageType: string;
  onTypeChange: (value: string) => void;
  images: UploadedImage[];
  onAddImages: (files: FileList) => void;
  onRemoveImage: (id: string) => void;
  error?: string;
};

const imageTypeOptions = ["Rentgen", "KT", "MRT", "UZI", "EKG", "Boshqa"];

const ImageUpload = ({
  imageType,
  onTypeChange,
  images,
  onAddImages,
  onRemoveImage,
  error
}: ImageUploadProps) => {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-[240px_1fr]">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Tasvir turi <span className="text-medical-green">*</span>
          </label>
          <select
            value={imageType}
            onChange={(event) => onTypeChange(event.target.value)}
            className="w-full px-4 py-3 text-sm"
          >
            <option value="" disabled>
              Turini tanlang
            </option>
            {imageTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error ? <p className="text-xs text-red-500">{error}</p> : null}
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Tibbiy tasvirlarni yuklash
          </label>
          <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-black/10 bg-white/40 px-4 py-8 text-sm text-text-muted transition-all duration-300 hover:border-ios-blue/50 hover:bg-white/60 hover:text-ios-blue">
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => {
                if (event.target.files && event.target.files.length > 0) {
                  onAddImages(event.target.files);
                }
              }}
            />
            Sudrab olib keling yoki bosing
          </label>
        </div>
      </div>
      {images.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <div
              key={image.id}
              className="overflow-hidden rounded-2xl border border-white/40 bg-white/60"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-white/80">
                <img
                  src={image.preview}
                  alt={image.file.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-text-muted">
                <div className="truncate">
                  <p className="font-semibold text-text-primary">
                    {image.type || "Tibbiy tasvir"}
                  </p>
                  <p className="truncate">{image.file.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveImage(image.id)}
                  className="rounded-full border border-white/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-text-muted transition hover:border-ios-blue/50 hover:text-ios-blue"
                >
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ImageUpload;
