/** Kompres & perkecil gambar upload menjadi data URL JPEG agar hemat penyimpanan browser. */
export function compressImage(file: File, maxSize = 1000, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("File bukan gambar"));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.onload = () => {
      const im = new Image();
      im.onerror = () => reject(new Error("Gambar tidak valid"));
      im.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(im.width, im.height));
        const w = Math.round(im.width * scale);
        const h = Math.round(im.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas tidak didukung"));
        ctx.drawImage(im, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      im.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/** Perkiraan ukuran data yang tersimpan di localStorage (dalam KB). */
export function storageUsageKB() {
  let total = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    total += (k.length + (localStorage.getItem(k)?.length ?? 0)) * 2;
  }
  return Math.round(total / 1024);
}
