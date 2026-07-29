"use client";

import JobCard from "@/components/vacancy/JobCard";
import VacancyDetailSkeleton from "@/components/vacancy/VacancyDetailSkeleton";
import { useVacancy } from "@/hooks/useVacancy";
import { useParams } from "next/navigation";

export default function PageClient() {
  const { id } = useParams();
  const { data: vacancy, isPending, error } = useVacancy(id);

  if (isPending) return <VacancyDetailSkeleton />;

  if (error) return <p style={{padding: "100px"}}>Gagal memuat detail lowongan.</p>;

  return (
    <main className="vacancy-detail">
      <header>
        <JobCard
          vacancy={vacancy}
          isPublic={true}
          isDetailPage={true}
        />
      </header>

      <section className="section-vacancy-detail">
        <header className="section-header">
          <p>{vacancy.employment_type_label}</p>
        </header>

        <article
          className="section-content"
          dangerouslySetInnerHTML={{
            __html: vacancy.description,
          }}
        />

        <div className="section-footer">
          <h3>Informasi Tambahan</h3>

          <div className="wrapper">
            <span>
              <h4>Pengalaman bekerja</h4>
              <p>{vacancy.minimum_experience_label}</p>
            </span>

            <span>
              <h4>Kandidat yang dibutuhkan</h4>
              <p>{vacancy.hiring_count} kandidat</p>
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}