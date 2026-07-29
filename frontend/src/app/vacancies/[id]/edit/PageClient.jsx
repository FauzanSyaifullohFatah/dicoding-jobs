"use client";

import Header from "@/components/layout/Header";
import VacancyForm from "@/components/vacancy/VacancyForm";
import VacancyFormSkeleton from "@/components/vacancy/VacancyFormSkeleton";
import { useChoices, useVacancy } from "@/hooks/useVacancy";
import { useParams } from "next/navigation";

export default function PageClient() {
  const { id } = useParams();
  const { data: choices, isLoading: loadingChoices } = useChoices();
  const { data: vacancy, isLoading: loadingVacancy, isFetching } = useVacancy(id);

  const isPending = loadingChoices || loadingVacancy || isFetching;

  return (
    <main className="vacancy-page">
      <Header
        title={"Edit lowongan pekerjaan"}
        shortDescription={"Perbarui informasi lowongan pekerjaan"}
        imgURL="/images/cover-image-header.jpg"
        oneRow={true}
      />

      <section>
        {isPending ? (
          <VacancyFormSkeleton />
        ) : (
          <VacancyForm
            key={`${vacancy.id}-${vacancy.updated_at}`}
            choices={choices}
            initialData={vacancy}
            isEdit={true}
          />
        )}
      </section>
    </main>
  )
}