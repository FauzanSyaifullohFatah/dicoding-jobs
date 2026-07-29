"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="logo">
        <Image
          src={"/icons/common/dicoding.svg"}
          alt={"Icon Dicoding"}
          width={28}
          height={28}
        />
        <p>Jobs</p>
      </div>

      <Link href="/vacancies">
        <p>Lowongan Kerja</p>
        {pathname === "/vacancies" && <span />}
      </Link>
      <Link href="/dashboard">
        <p>Dashboard</p>
        {pathname === "/dashboard" && <span />}
      </Link>
    </nav>
  );
}