import type { ImageMetadata } from 'astro';
import fotoJaya from '../assets/tim/jaya-mendrofa.jpg';

// Data tim dari klien. Untuk sekarang baru satu orang (Des 2026).
// Halaman profil /tim/[slug] dan menu Tim baru muncul untuk anggota yang punya `bio`.
// Tanpa `foto`, potret diganti panel inisial berwarna.
export type Anggota = {
  slug: string;
  nama: string;
  gelar: string;
  jabatan: string;
  inisial: string;
  warna: 'hijau' | 'bata' | 'tinta' | 'pasir';
  foto?: ImageMetadata;
  ringkas: string;
  fokus: string[];
  bio: string[];
  pendidikan: string[];
};

export const tim: Anggota[] = [
  {
    slug: 'jaya-mendrofa',
    nama: 'Jaya Mendrofa',
    gelar: 'S.H., M.H., C.Med., CRP',
    jabatan: 'Direktur Utama',
    inisial: 'JM',
    warna: 'hijau',
    foto: fotoJaya,
    ringkas: 'Advokat, Konsultan Hukum Perusahaan, Mediator, Praktisi Manajemen Risiko dan Asesor.',
    fokus: [],
    bio: [],
    pendidikan: [],
  },
];

/** Anggota yang sudah punya profil lengkap, jadi boleh punya halaman sendiri. */
export const timBerprofil = tim.filter((a) => a.bio.length > 0);
