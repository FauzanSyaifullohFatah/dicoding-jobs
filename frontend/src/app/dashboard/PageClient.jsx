"use client";

import { useVacancies } from "@/hooks/useVacancy";
import Aside from "@/components/layout/Aside";
import VacancyList from "@/components/vacancy/VacancyList";
import Link from "next/link";
import Image from "next/image";

export default function PageClient() {
  const {
    data = [],
    isPending,
    error
  } = useVacancies();

  return (
    <main className="dashboard-page">
      <Aside />

      <section>
        <header className="section-header">
          <h1>Lowongan Saya</h1>
          <Link href={"/vacancies/create"}>
            <Image
              src={"/icons/action/create.svg"}
              alt="Icon Create"
              width={16}
              height={16}
            />
            Buat lowongan
          </Link>
        </header>

        <VacancyList
          vacancies={data}
          isPending={isPending}
          isError={error}
        />
      </section>
    </main>
  )
}