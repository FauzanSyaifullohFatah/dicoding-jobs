import { useState } from "react";
import { useCreateVacancy, useUpdateVacancy } from "@/hooks/useVacancy";
import { useRouter } from "next/navigation";
import Input from "../ui/input/Input";


const EMPTY_FORM = {
  title: "",
  position: "",
  employment_type: "",
  hiring_count: "",
  expires_at: "",
  location: "",
  is_remote: false,
  description: "",
  minimum_salary: "",
  maximum_salary: "",
  is_visible_salary: false,
  minimum_experience: "",
};

export default function VacancyForm({
  choices,
  initialData = null,
  isEdit = false,
}) {
  const [formData, setFormData] = useState(() =>
    initialData ?? EMPTY_FORM
  );

  const [salaryError, setSalaryError] = useState("");
  const [descriptionError, setDescriptionError] = useState();

  const { mutate: createVacancy, isPending: isCreating } = useCreateVacancy();
  const { mutate: updateVacancy, isPending: isUpdating } = useUpdateVacancy();

  const isPending = isCreating || isUpdating;
  const router = useRouter();

  const submitLabel = isPending
    ? isEdit
      ? "Menyimpan..."
      : "Membuat..."
    : isEdit
      ? "Simpan perubahan"
      : "Buat lowongan";

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isDescriptionEmpty = (html) => {
      const div = document.createElement("div");
      div.innerHTML = html;

      return div.textContent.trim() === "";
    };

    if (isDescriptionEmpty(formData.description)) {
      setDescriptionError("Deskripsi wajib diisi.");
      return;
    }
    setDescriptionError("");

    if (
      formData.maximum_salary !== null &&
      formData.maximum_salary !== "" &&
      formData.maximum_salary < formData.minimum_salary
    ) {
      setSalaryError("Rentang gaji tidak valid")
      return;
    }
    setSalaryError("");

    if (isEdit) {
      updateVacancy(
        {
          id: initialData.id,
          data: formData,
        },
        {
          onSuccess: () => router.push("/dashboard"),
        },
      );
    } else {
      createVacancy(formData, {
        onSuccess: () => router.push("/vacancies"),
      });
    }
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      <Input
        label={"Judul lowongan"}
        type={"text"}
        placeholder={"Masukan Judul Lowongan"}
        helper={"Contoh: Android Native Developer"}
        value={formData.title}
        onChange={(e) => handleChange("title", e.target.value)}
        required
      />

      <Input
        label={"Posisi"}
        type={"dropdown"}
        placeholder={"Pilih posisi yang dicari"}
        value={formData.position}
        choices={choices?.positions ?? []}
        onChange={(value) => handleChange("position", value)}
        required
      />

      <Input
        label={"Tipe pekerjaan"}
        type={"radio"}
        name={"employment_type"}
        value={formData.employment_type}
        choices={choices?.employment_types ?? []}
        onChange={(value) => handleChange("employment_type", value)}
        required
      />

      <Input
        label={"Kandidat yang dibutuhkan"}
        type={"number"}
        value={formData.hiring_count}
        placeholder={"Masukan jumlah kandidat yang dibutuhkan"}
        onChange={(e) => handleChange("hiring_count", e.target.value)}
        required
      />

      <Input
        type={"date"}
        label={"Aktif Hingga"}
        value={formData.expires_at}
        onChange={(e) => handleChange("expires_at", e.target.value)}
        required
      />

      <Input
        type={"dropdown"}
        label={"Lokasi"}
        value={formData.location}
        choices={choices?.locations ?? []}
        placeholder={"Pilih lokasi"}
        remoteOption={true}
        remoteChecked={formData.is_remote}
        onChangeRemote={(e) => handleChange("is_remote", e.target.checked)}
        onChange={(value) => handleChange("location", value)}
        required
      />

      <Input
        type={"description"}
        value={formData.description}
        label={"Deskripsi"}
        helper={"Anda bisa mengubah templat yang telah disediakan di atas."}
        onChange={(value) => handleChange("description", value)}
        error={descriptionError}
        required
      />

      <Input
        type={"salary"}
        label={"Rentang gaji perbulan"}
        helper={
          'Anda tidak perlu mengisi kolom "Maksimum" jika yang dimasukkan adalah gaji pokok.'
        }
        minValue={formData.minimum_salary}
        maxValue={formData.maximum_salary}
        onChangeMinValue={(e) => handleChange("minimum_salary", e.target.value)}
        onChangeMaxValue={(e) => handleChange("maximum_salary", e.target.value)}
        onChangeVisibleSalary={(e) =>
          handleChange("is_visible_salary", e.target.checked)
        }
        error={salaryError}
        visibleSalary={true}
        visibleSalaryChecked={formData.is_visible_salary}
        required
      />

      <Input
        type={"radio"}
        label={"Minimum pengalaman bekerja"}
        name={"minimum_experience"}
        value={formData.minimum_experience}
        choices={choices?.minimum_experiences ?? []}
        onChange={(value) => handleChange("minimum_experience", value)}
        required
      />

      <div className="buttons">
        <button type="submit" disabled={isPending}>
          {submitLabel}
        </button>

        <button type="button" onClick={() => router.push("/vacancies")}>
          Batal
        </button>
      </div>
    </form>
  );
}