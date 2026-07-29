import { useDeleteVacancy } from "@/hooks/useVacancy";
import { formatDate } from "@/utils/formatDate";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function JobCard({ vacancy, isPublic, isDetailPage }) {
  const { mutate: deleteVacancy, isPending } = useDeleteVacancy();

  const router = useRouter();

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus lowongan ini?",
    );

    if (!confirmed) return;

    deleteVacancy(vacancy.id);
  };

  return (
    <article
      data-testid="job-card"
      className={`job-card ${isPublic ? "public" : ""}`}
      onClick={() => router.push(`/vacancies/${vacancy.id}`)}
      >
      <div className="job-detail">
        <Image
          src={isPublic ? "/images/cover-image-public-job.svg" : "/images/cover-image-job.svg"}
          alt="Cover Image Jobs"
          width={isPublic ? 96 : 64}
          height={isPublic ? 96 : 64}
        />

        <div className="job-info">
          <section className="job-title">
            <h2 data-testid="job-title">{vacancy.title}</h2>

            {isDetailPage && <small>Sektor Bisnis: Technology</small>}

            {!isDetailPage && (
              <div className="job-date">
                <span>
                  {!isPublic && 
                    <Image
                      src="/icons/vacancy/upload.svg"
                      alt="Icon Upload"
                      width={16}
                      height={16}
                    />
                  }

                  <small>
                    {isPublic ? "Dibuat pada " : "Dibuat: "}
                    {formatDate(vacancy.created_at)}
                  </small>
                </span>
                <span>
                  {!isPublic &&
                    <Image
                      src="/icons/vacancy/time.svg"
                      alt="Icon Time"
                      width={16}
                      height={16}
                    />
                  }
                  <small>
                    {isPublic ? "Lamar sebelum " : "Aktif hingga: "}
                    {formatDate(vacancy.expires_at)}
                  </small>
                </span>
              </div>
            )}
          </section>

          {isPublic && (
            <section className="short-info">
              <span>
                <p>
                  <Image
                    src="/icons/vacancy/company.svg"
                    alt="Icon Company"
                    width={16}
                    height={16}
                  />
                  Dicoding Indonesia
                </p>
                {!isDetailPage && <p>{vacancy.employment_type_label}</p>}
              </span>

              <span>
                <p>
                  <Image
                    src="/icons/vacancy/location.svg"
                    alt="Icon Location"
                    width={16}
                    height={16}
                  />
                  {vacancy.location_label}
                </p>
                {!isDetailPage && (
                  <p>
                    <Image
                      src="/icons/common/jobs.svg"
                      alt="Icon Work"
                      width={16}
                      height={16}
                    />
                    {vacancy.minimum_experience_label}
                  </p>
                )}
              </span>

              {isDetailPage && (
                <span>
                  <p>
                    <Image
                      src="/icons/vacancy/users.svg"
                      alt="Icon Users"
                      width={16}
                      height={16}
                    />
                    50-100 Karyawan
                  </p>
                </span>
              )}
            </section>
          )}

          {!isPublic && (
            <section className="job-action">
              <Link
                href={`/vacancies/${vacancy.id}/edit`}
                className="buttons"
                onClick={(e) => e.stopPropagation()}
                >
                <Image
                  src="/icons/action/edit.svg"
                  alt="Icon Edit"
                  width={16}
                  height={16}
                />
                Edit
              </Link>

              <button
                className="buttons"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
                >
                <Image
                  src="/icons/action/delete.svg"
                  alt="Icon Delete"
                  width={16}
                  height={16}
                />
                Hapus
              </button>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}