import Hero from "@/component/hero";
import SkillCard from "@/component/SkillCard";
import Kartu from "@/component/kartu";
const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = [
  "Menggambar",
  "Membaca komik",
  "Menonton film",
  "Mendengarkan musik",
  "Mendesain",
  "Menulis cerita",
];

const rencana = [
  "Menuntaskan Kelas Industri UBIG sampai Semester 4",
  "Magang di perusahaan teknologi",
  "Bekerja sebagai Web Developer",
];

const jadwal = [
  {
    hari: "Senin",
    waktu: "19.00 - 20.00",
    kegiatan: "Membaca materi",
  },
  {
    hari: "Rabu",
    waktu: "19.00 - 20.00",
    kegiatan: "Mengerjakan tugas",
  },
  {
    hari: "Jumat",
    waktu: "19.00 - 20.00",
    kegiatan: "Merekam video laporan",
  },
];

export default function Home() {
  return (
  <main className="mx-auto max-w-5xl px-4 py-10 space-y-6">

    <Hero
      nama="Suci Setyo Putri"
      tagline="Siswa kelas X SMK, calon Junior Web Developer"
    />

    {/* Tentang Saya */}
    <Kartu judul="Tentang Saya">
      <p className="text-gray-600">
        Halo! Perkenalkan, nama saya Suci Setyo Putri.
        Saya adalah siswa SMK yang tertarik dengan
        dunia teknologi dan pemrograman.
      </p>
    </Kartu>

    {/* Hobi dan Cita-cita */}
    <div className="grid gap-6 md:grid-cols-2">

      <Kartu judul="Hobi">
        <ul className="list-disc pl-5 text-gray-600">
          {hobi.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Kartu>

     <Kartu judul="Cita-cita">
  <p>
    Menjadi <strong>Full Stack Web Developer.</strong>
    Langkah yang saya rencanakan:
  </p>

  <ol className="list-decimal pl-10 mt-6 space-y-2">
    {rencana.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ol>
</Kartu>

    </div>

    {/* Keahlian */}
    <Kartu judul="Keahlian">
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((skill) => (
          <SkillCard
            key={skill.nama}
            nama={skill.nama}
            level={skill.level}
          />
        ))}
      </div>
    </Kartu>

    {/* Jadwal Belajar */}
    <Kartu judul="Jadwal Belajar">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-utama text-white">
            <tr>
              <th className="p-3">Hari</th>
              <th className="p-3">Waktu</th>
              <th className="p-3">Kegiatan</th>
            </tr>
          </thead>

          <tbody>
            {jadwal.map((item) => (
              <tr key={item.hari} className="border-b">
                <td className="p-3">{item.hari}</td>
                <td className="p-3">{item.waktu}</td>
                <td className="p-3">{item.kegiatan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Kartu>

  </main>
);
}