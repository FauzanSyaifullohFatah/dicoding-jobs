import Image from "next/image";

export default function Aside() {
  return (
    <aside>
      <div className="aside-header">
        <span>Jobs</span>
        <Image
          src={"/images/aside-image-jobs.png"}
          alt="Aside Image Jobs"
          width={92}
          height={92}
        />
      </div>

      <ul className="aside-menu">
        <li className="item">
          <Image
            src={"/icons/common/jobs.svg"}
            alt="Icon Jobs"
            width={24}
            height={24}
          />
          Lowongan Saya
        </li>
      </ul>
    </aside>
  )
}