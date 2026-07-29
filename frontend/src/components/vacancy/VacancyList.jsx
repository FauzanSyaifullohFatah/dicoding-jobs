import { useState } from "react";
import JobCard from "./JobCard";
import JobCardSkeleton from "./JobCardSkeleton";
import Image from "next/image";

export default function VacancyList({
  vacancies = [],
  isPublic,
  isPending,
  isError,
}) {
  const [search, setSearch] = useState("");

  const filteredVacancies = vacancies.filter((vacancy) =>
    vacancy?.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className={`vacancy-list ${isPublic ? "public" : ""}`}>
      {isPublic && (
        <header className="header-vacancy-list">
          <h2>Daftar Pekerjaan Terbaru</h2>

          <div className="search-box">
            <Image
              id="search-icon"
              src="/icons/common/search.svg"
              alt="Icon Search"
              width={20}
              height={20}
            />
            <input
              data-testid="search-input"
              type="text"
              placeholder="Pekerjaan apa yang sedang kamu cari?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>
      )}

      {isPending ? (
        <>
          <JobCardSkeleton isPublic={isPublic} />
          <JobCardSkeleton isPublic={isPublic} />
          <JobCardSkeleton isPublic={isPublic} />
          <JobCardSkeleton isPublic={isPublic} />
        </>
      ) : (
        vacancies?.length === 0 ? (
          <article className="empty-job">
          <h3 id="empty-message-vacancies">
            {isPublic ? (
              "Belum ada lowongan yang tersedia"
            ) : (
              "Kamu belum menambahkan lowongan pekerjaan"
            )}
          </h3>
        </article>
        ) : (
          filteredVacancies.length === 0
            ? (
              <h3 id="empty-message-vacancies">Lowongan yang kamu cari tidak ditemukan</h3>
            )
            : (
              filteredVacancies.map((vacancy) => (
                <JobCard key={vacancy.id} vacancy={vacancy} isPublic={isPublic} />
              ))
            )
        )
      )}
    </section>
  );
}