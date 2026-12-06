// Academic titles (gelar) per lecturer, keyed by the name in data/dosen_kshe.csv.
// Source: KSHE division pages and the lecturer profile page on kshe.ipb.ac.id (checked Dec 2026):
//   https://kshe.ipb.ac.id/organisasi-2/sejalan-dengan-mandat-departemen-kshe-bidang-ilmiah-dikembangkan-dalam-departemen-kshe-menjadi-5-emsl-mkk-rae-kkt-dan-hkjl/
//   https://kshe.ipb.ac.id/profil/profil-dosen-pendidikan-sarjana-magister-doktoral-guru-besar-bidang-keahlian-dan-bagian-divisi-keilmuan-penelitian-pendidikan-penganbdian/
//   https://kshe.ipb.ac.id/profil/pejabat/
// Only academic titles are kept (e.g. "H." is left out). Punctuation is normalised ("S.Hut." not "S.Hut").
type Title = { before?: string; after?: string };

export const TITLES: Record<string, Title> = {
  // Ekologi dan Manajemen Satwa Liar
  "Ani Mardiastuti": { before: "Prof. Dr. Ir.", after: "M.Sc." },
  "Yeni Aryati Mulyani": { before: "Dr. Ir.", after: "M.Sc." },
  "Nyoto Santoso": { before: "Prof. Dr. Ir.", after: "M.S." },
  "Jarwadi Budi Hernowo": { before: "Prof. Dr. Ir.", after: "M.Sc.F.Trop." },
  "Dones Rinaldi": { before: "Ir.", after: "M.Sc.F.Trop." },
  "Mirza Dikari Kusrini": { before: "Prof. Dr. Ir.", after: "M.Si." },
  "Abdul Haris Mustari": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  "Dede Aulia Rahman": { before: "Dr.", after: "S.Hut., M.Si." },
  "Sutopo": { after: "S.Hut., M.Si." },
  // Bioprospeksi dan Pemanfaatan Hidupan Liar
  "Yanto Santosa": { before: "Prof. Dr. Ir.", after: "D.E.A." },
  "Ervizal A.M. Zuhud": { before: "Prof. Dr. Ir.", after: "M.S." },
  "Burhanuddin Masy’ud": { before: "Prof. Dr. Ir.", after: "M.S." },
  "Agus Hikmat": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  "Siswoyo": { before: "Ir.", after: "M.Si." },
  "Lin Nuriah Ginoga": { before: "Ir.", after: "M.Si." },
  "Edhi Sandra": { before: "Ir.", after: "M.Si." },
  "Syafitri Hidayati": { after: "S.Hut., M.Si., Ph.D." },
  // Analisis Lingkungan dan Geo Spasial Modeling
  "Lilik Budi Prasetyo": { before: "Prof. Dr. Ir.", after: "M.Sc." },
  "Agus Priyono": { before: "Ir.", after: "M.S." },
  "Rachmad Hermawan": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  "Siti Badriyah Rushayati": { before: "Prof. Dr. Ir.", after: "M.Si." },
  // Division page lists both "M.Env." and "M.Sc."; the profile page's education record says M.Env. (Tsukuba).
  "Yudi Setiawan": { before: "Dr.", after: "S.P., M.Env." },
  // Division page omits "Dr."; the profile page lists a Ph.D. (Chiba University).
  "Arif Kurnia Wijayanto": { before: "Dr.", after: "S.TP., M.Sc." },
  // Manajemen Kawasan Konservasi
  "Sambas Basuni": { before: "Prof. Dr. Ir.", after: "M.S." },
  "Haryanto": { before: "Ir.", after: "M.S." },
  "Rinekso Soekmadi": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  "Harnios Arief": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  // Not on the division page (passed away 2024); built from the profile page's education record (Ir., M.Si., Dr.).
  "Tutut Sunarminto": { before: "Dr. Ir.", after: "M.Si." },
  "Arzyana Sunkar": { before: "Dr. Ir.", after: "M.Sc." },
  "Nandi Kosmaryandi": { before: "Dr. Ir.", after: "M.Sc.F.Trop." },
  // Rekreasi Alam dan Ekowisata
  "EKS Harini Muntasib": { before: "Prof. Dr.", after: "M.S." },
  "Ricky Avenzora": { before: "Prof. Dr. Ir.", after: "M.Sc.F.Trop." },
  // Division page: "Dr. Eva Rachmawati, S.Hut, M.Si"; the officials page writes "Dr. Ir. ..., M.Si". Division page used.
  "Eva Rachmawati": { before: "Dr.", after: "S.Hut., M.Si." },
  "Resti Meilani": { after: "S.Hut., M.Si." },
  "Fairuz Rafidah Aflaha": { after: "S.KPm., M.S." },
  "Amrina Rosyada": { after: "S.TP., M.Agr.Sc." },
};

/** Name with academic titles, e.g. "Prof. Dr. Ir. Ani Mardiastuti, M.Sc." Falls back to the bare name. */
export function fullName(name: string): string {
  const t = TITLES[name];
  if (!t) return name;
  return `${t.before ? `${t.before} ` : ""}${name}${t.after ? `, ${t.after}` : ""}`;
}
