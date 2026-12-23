// The site's sun, cut by two bars so it reads as an S. public/favicon.svg is the same shape.
export default function Logo() {
  return (
    <>
      <svg className="mark-sun" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-sun" gradientUnits="userSpaceOnUse" x1="32" y1="1" x2="32" y2="63">
            <stop stopColor="#E4351A" />
            <stop offset=".5" stopColor="#F2541B" />
            <stop offset="1" stopColor="#FF922E" />
          </linearGradient>
        </defs>
        <path
          fill="url(#logo-sun)"
          d="M60.14 19A31 31 0 0 0 1.59 38H34a3.5 3.5 0 0 1 0 7H3.86A31 31 0 0 0 62.41 26H30a3.5 3.5 0 0 1 0-7Z"
        />
      </svg>
      Shamroza
    </>
  );
}
