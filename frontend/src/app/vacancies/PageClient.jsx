"use client";

import Header from "@/components/layout/Header";
import VacancyList from "@/components/vacancy/VacancyList";
import { useVacancies } from "@/hooks/useVacancy";

export default function PageClient() {
  const {
    data = [],
    isPending,
    error,
  } = useVacancies();

  return (
    <main>
      <Header
        label={"Dicoding Jobs"}
        title={"Temukan lowongan yang cocok untuk kamu"}
        imgURL={"/images/cover-image-header.jpg"}
      />

      <VacancyList
        vacancies={data}
        isPublic={true}
        isPending={isPending}
        isError={error}
      />
    </main>
  );
}