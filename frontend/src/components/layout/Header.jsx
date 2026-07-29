import Image from "next/image"

export default function Header({ label, title, shortDescription, imgURL, oneRow }) {
  return (
    <header className="header">
      <span>{label}</span>

      <h1 className={oneRow ? "one-row" : null}>
        {title}
        <Image
          className="cover-image"
          src={imgURL}
          alt={title}
          width={203}
          height={61}
        />
      </h1>
      
      <p className="short-description">{shortDescription}</p>
    </header>
  )
}