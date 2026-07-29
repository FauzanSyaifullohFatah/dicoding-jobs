"use client";

import Header from "@/components/layout/Header";
import VacancyForm from "@/components/vacancy/VacancyForm";
import { useChoices } from "@/hooks/useVacancy";

export default function PageClient() {
  const { data } = useChoices();

  return (
    <main className="vacancy-page">
      <Header
        title={"Buat lowongan pekerjaan"}
        shortDescription={"Dicoding Jobs menghubungkan industri dengan talenta yang tepat. Mencari tim baru tidak harus melelahkan dan boros biaya."}
        imgURL={"/images/cover-image-header.jpg"}
        oneRow={true}
      />

      <section>
        <VacancyForm
          choices={data}
        />
      </section>
    </main>
  )
}