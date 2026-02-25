"use client";

import { useRef, useState } from "react";
import {
  COMPRESS_THRESHOLD_BYTES,
  COMPRESS_TARGET_BYTES,
  COMPRESS_MAX_DIMENSION,
  ALLOWED_MIME_TYPES,
  ALLOWED_TYPES_LABEL,
  formatBytes,
} from "@/lib/photo-config";

function compressImage(file: File): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > COMPRESS_MAX_DIMENSION || height > COMPRESS_MAX_DIMENSION) {
        const ratio = Math.min(
          COMPRESS_MAX_DIMENSION / width,
          COMPRESS_MAX_DIMENSION / height,
        );
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);

      let quality = 0.7;
      const tryCompress = () => {
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("Compression failed"));
            if (blob.size > COMPRESS_TARGET_BYTES && quality > 0.1) {
              quality -= 0.1;
              tryCompress();
            } else {
              resolve(
                new File([blob], file.name, { type: "image/jpeg" }),
              );
            }
          },
          "image/jpeg",
          quality,
        );
      };
      tryCompress();
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = URL.createObjectURL(file);
  });
}

export default function ProfilePhotoUpload({
  currentPhotoUrl,
  uploadAction,
  deleteAction,
}: {
  currentPhotoUrl: string | null;
  uploadAction: (formData: FormData) => Promise<void>;
  deleteAction: () => Promise<void>;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [compressedFile, setCompressedFile] = useState<File | null>(null);
  const [oversizedFile, setOversizedFile] = useState<File | null>(null);
  const [compressing, setCompressing] = useState(false);

  function resetState() {
    setPreview(null);
    setFileName(null);
    setError(null);
    setCompressedFile(null);
    setOversizedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function loadPreview(file: File) {
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      resetState();
      return;
    }

    setError(null);
    setOversizedFile(null);
    setCompressedFile(null);

    if (!ALLOWED_MIME_TYPES.includes(file.type as typeof ALLOWED_MIME_TYPES[number])) {
      setError(`Invalid file type. Use ${ALLOWED_TYPES_LABEL}.`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > COMPRESS_THRESHOLD_BYTES) {
      setOversizedFile(file);
      setError(
        `File is ${formatBytes(file.size)} — too large. We can compress it to ~${formatBytes(COMPRESS_TARGET_BYTES)}, or you can choose a smaller file.`,
      );
      return;
    }

    setFileName(file.name);
    setCompressedFile(null);
    loadPreview(file);
  }

  async function handleCompress() {
    if (!oversizedFile) return;
    setCompressing(true);
    setError(null);
    try {
      const compressed = await compressImage(oversizedFile);
      setCompressedFile(compressed);
      setOversizedFile(null);
      setFileName(
        `${compressed.name} (compressed to ${formatBytes(compressed.size)})`,
      );
      loadPreview(compressed);
    } catch {
      setError("Failed to compress image. Please choose a smaller file.");
    } finally {
      setCompressing(false);
    }
  }

  function handleChooseDifferent() {
    resetState();
    fileInputRef.current?.click();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData();
    if (compressedFile) {
      formData.set("photo", compressedFile);
    } else if (fileInputRef.current?.files?.[0]) {
      formData.set("photo", fileInputRef.current.files[0]);
    }
    await uploadAction(formData);
  }

  const displayUrl = preview || currentPhotoUrl;

  return (
    <div className="flex flex-col items-center gap-3">
      {displayUrl ? (
        <img
          src={displayUrl}
          alt="Profile photo"
          className="h-20 w-20 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-200 text-xl font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          ?
        </div>
      )}

      {error && (
        <div className="w-full rounded-md bg-red-50 p-3 text-center text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      {oversizedFile && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCompress}
            disabled={compressing}
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {compressing ? "Compressing..." : "Compress photo"}
          </button>
          <button
            type="button"
            onClick={handleChooseDifferent}
            className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            Choose different file
          </button>
        </div>
      )}

      {!oversizedFile && (
        <form onSubmit={handleSubmit}>
          <input
            ref={fileInputRef}
            type="file"
            name="photo"
            accept={ALLOWED_MIME_TYPES.join(",")}
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex gap-2">
            {!preview && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {currentPhotoUrl ? "Change photo" : "Add photo"}
              </button>
            )}

            {preview && (
              <>
                <button
                  type="submit"
                  className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Save photo
                </button>
                <button
                  type="button"
                  onClick={resetState}
                  className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      )}

      {!preview && !oversizedFile && currentPhotoUrl && (
        <form action={deleteAction}>
          <button
            type="submit"
            className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"
          >
            Remove photo
          </button>
        </form>
      )}

      {fileName && !oversizedFile && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{fileName}</p>
      )}
    </div>
  );
}
