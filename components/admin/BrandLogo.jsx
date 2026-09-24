import Image from "next/image";
import Link from "next/link";
import s from "@/styles/Admin.module.css";

export default function BrandLogo() {
  return (
    <Link href="/" className={s.logo} aria-label="Pranto Agro home">
      <Image
        src="/logo/logo.png"
        alt="Pranto Agro"
        width={500}
        height={500}
        priority
      />
    </Link>
  );
}
