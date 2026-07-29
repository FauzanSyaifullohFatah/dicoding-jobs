import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <section>
        <Image
          src={"/images/logo-dicoding.png"}
          alt="Logo Dicoding"
          width={138}
          height={34}
        />
        <address>
          Dicoding Space<br />
          Jl. Batik Kumeli No.50, Sukaluyu,<br />
          Kec. Cibeunying Kaler, Kota Bandung Jawa Barat 40123
        </address>
      </section>
    </footer>
  );
}