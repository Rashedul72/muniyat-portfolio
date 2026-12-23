import type { CSSProperties } from "react";
import Image from "next/image";
import { CatsSitting, CatWalk } from "./components/cats";
import { ScrollEffects } from "./components/motion";
import { SiteNav } from "./components/site-nav";

const focusAreas = [
  {
    title: "Finance",
    copy: "A foundation in how organisations raise, allocate, and steward capital, with an eye for clarity and discipline.",
  },
  {
    title: "Investment",
    copy: "Study of markets, valuation, and long-term decision making: weighing risk, return, and the story behind the numbers.",
  },
  {
    title: "Analysis",
    copy: "Honours training that asks for careful reading of financial information before a conclusion is drawn.",
  },
  {
    title: "Stewardship",
    copy: "A graduate’s view of money as something to be understood well, then handled with patience and care.",
  },
];

const paintings = [
  {
    src: "/images/canvas/floral-panels.jpg",
    alt: "Three canvases of large pink flowers with gold edges, leaning on a wall while a white cat sniffs the last one",
    caption: "Flowers in three panels, with one curious visitor",
    className: "aspect-[4/3] w-[84vw] lg:h-[62svh] lg:w-auto",
    sizes: "(max-width: 1024px) 84vw, 83vh",
  },
  {
    src: "/images/canvas/peonies-daylight.jpg",
    alt: "Canvas of pink peonies with a gold painted border, in soft daylight",
    caption: "Peonies, in daylight",
    className: "aspect-[3/4] w-[68vw] lg:h-[62svh] lg:w-auto",
    sizes: "(max-width: 1024px) 68vw, 47vh",
  },
  {
    src: "/images/canvas/peonies-shadow.jpg",
    alt: "The peony canvas crossed by window shadows in strong sun",
    caption: "Peonies, with window shadows",
    className: "aspect-[3/4] w-[68vw] lg:h-[62svh] lg:w-auto",
    sizes: "(max-width: 1024px) 68vw, 47vh",
  },
  {
    src: "/images/canvas/peonies-wall-close.jpg",
    alt: "The peony canvas hanging on a pale wall",
    caption: "Peonies, on the wall",
    className: "aspect-[3/4] w-[68vw] lg:h-[62svh] lg:w-auto",
    sizes: "(max-width: 1024px) 68vw, 47vh",
  },
];

const moments = [
  {
    src: "/images/1.jpeg",
    alt: "Nafisa holding Miki",
    title: "Miki",
    copy: "The one with the collar.",
    className: "order-2 lg:order-1 lg:mt-44",
    sizes: "(max-width: 1024px) 50vw, 27vw",
  },
  {
    src: "/images/3.jpeg",
    alt: "Nafisa holding Miki and Snowy together",
    title: "Together",
    copy: "Miki and Snowy, both in her arms.",
    className: "order-1 col-span-2 lg:order-2 lg:col-span-1",
    sizes: "(max-width: 1024px) 100vw, 42vw",
  },
  {
    src: "/images/2.jpeg",
    alt: "Nafisa holding Snowy",
    title: "Snowy",
    copy: "Soft paws, bright eyes.",
    className: "order-3 lg:mt-20",
    sizes: "(max-width: 1024px) 50vw, 27vw",
  },
];

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

/** Flowers cut out of Nafisa's own peony canvas. Purely decorative. */
function Peonies({ kind, sizes }: { kind: "spray" | "bloom"; sizes: string }) {
  const [width, height] = kind === "spray" ? [1380, 1920] : [883, 782];
  return (
    <Image
      src={`/images/canvas/peony-${kind}.webp`}
      alt=""
      width={width}
      height={height}
      sizes={sizes}
      loading="eager"
      className="h-auto w-full"
    />
  );
}

export default function Home() {
  return (
    <div id="top">
      <ScrollEffects />
      <SiteNav />

      <main>
        <section className="on-dark overflow-x-clip bg-leaf text-petal">
          <div className="mx-auto grid max-w-[90rem] justify-items-center gap-y-8 px-5 pb-8 pt-6 text-center sm:px-8 lg:min-h-[calc(100svh-4rem-124px)] lg:grid-cols-[1.25fr_0.75fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:justify-items-start lg:gap-x-10 lg:gap-y-0 lg:py-6 lg:text-left">
            <h1 className="hero-name font-display lg:col-start-1 lg:row-start-2">
              <span className="hero-first block">Nafisa</span>{" "}
              <span className="hero-last block">Muniyat</span>
            </h1>

            <div className="relative w-[62vw] max-w-[20rem] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:w-auto lg:max-w-none lg:place-self-center">
              <div className="hero-frame gilt relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/images/Main.jpeg"
                  alt="Portrait of Nafisa Muniyat"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 62vw, 29rem"
                  className="object-cover object-[center_30%]"
                />
              </div>
              <div data-parallax="-70" className="parallax pointer-events-none absolute inset-0">
                <div className="bloom absolute -right-[22%] -top-[7%] lg:-right-[15%] w-[44%] origin-bottom-left">
                  <Peonies kind="spray" sizes="(max-width: 1024px) 34vw, 15rem" />
                </div>
              </div>
              <div data-parallax="50" className="parallax pointer-events-none absolute inset-0">
                <div
                  className="bloom absolute -bottom-[8%] -left-[30%] w-[56%] origin-top-right"
                  style={vars({ "--at": "1s" })}
                >
                  <Peonies kind="bloom" sizes="(max-width: 1024px) 36vw, 16rem" />
                </div>
              </div>
            </div>

            <div className="hero-fade lg:mt-10 lg:col-start-1 lg:row-start-3">
              <p className="max-w-lg text-lg leading-8 lg:text-xl">
                Finance and Investment graduate from UCSI University, Kuala
                Lumpur. Thoughtful with numbers, warm in life, and building a
                careful view of markets.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 lg:justify-start">
                <a
                  href="#education"
                  className="inline-flex h-12 items-center bg-peony px-6 font-medium text-leaf transition hover:bg-petal active:scale-95"
                >
                  View education
                </a>
                <a href="#moments" className="link">
                  Meet Miki & Snowy
                </a>
              </div>
            </div>
          </div>
          <CatWalk />
        </section>

        <section id="about" className="overflow-x-clip bg-petal">
          <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_22rem] lg:gap-20 lg:py-36">
            <div>
              <h2 className="sr-only">About</h2>
              <p
                data-reveal="up"
                className="font-display max-w-4xl text-[clamp(1.75rem,3.5vw,3.25rem)] leading-[1.28]"
              >
                Her studies sit where finance meets markets: how capital works,
                how investments are judged, and how{" "}
                <em className="text-rose">patient thinking</em> can turn
                information into a sound decision.
              </p>
              <div className="mt-12 grid max-w-4xl gap-8 text-lg leading-8 text-moss md:grid-cols-2 md:gap-12">
                <p data-reveal="up">
                  Nafisa completed her bachelor’s degree at UCSI University in
                  Kuala Lumpur, Malaysia, graduating in 2023 with a Bachelor of
                  Science (Honours) in Finance and Investment.
                </p>
                <p data-reveal="up" style={vars({ "--delay": "0.12s" })}>
                  Away from textbooks, she paints flowers on canvas and shares
                  her days with two cats, Miki and Snowy, whose company is as
                  much a part of her story as the degree she earned.
                </p>
              </div>
            </div>
            <div className="relative mx-auto w-56 self-center lg:w-full">
              <div data-parallax="-90" className="parallax">
                <div data-reveal="bloom">
                  <Peonies kind="spray" sizes="22rem" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="bg-petal">
          <div className="mx-auto grid max-w-[90rem] gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:pb-40">
            <div>
              <div
                data-reveal="up"
                className="gilt relative bg-white px-6 py-14 text-center sm:px-12 sm:py-20 lg:sticky lg:top-28"
              >
                <h2 className="text-lg text-moss">Education</h2>
                <p className="font-display mt-6 text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.08]">
                  Finance and Investment
                </p>
                <p className="font-display mt-6 text-xl italic text-rose sm:text-2xl">
                  Bachelor of Science (Honours)
                </p>
                <p className="mt-8 text-lg leading-8">
                  UCSI University
                  <br />
                  Kuala Lumpur, Malaysia
                  <br />
                  2023
                </p>
              </div>
            </div>
            <div className="lg:py-6">
              <p data-reveal="up" className="max-w-xl text-lg leading-8 text-moss">
                An honours programme covering the language of finance and the
                practice of investment, from financial foundations to a more
                considered reading of markets.
              </p>
              {focusAreas.map((item) => (
                <div key={item.title} data-reveal="up" className="mt-14 lg:mt-20">
                  <h3 className="font-display text-4xl sm:text-5xl">{item.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-8 text-moss">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="canvas" data-pan className="gallery on-dark bg-leaf text-petal">
          <div className="gallery-pin">
            <div className="gallery-track">
              <div className="px-5 sm:px-8 lg:w-[31rem] lg:pl-[max(2rem,calc((100vw-90rem)/2+2rem))] lg:pr-0 lg:box-content">
                <h2 className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none">
                  Canvas
                </h2>
                <p className="mt-6 max-w-sm text-lg leading-8">
                  Nafisa also paints: flowers in pink and green, finished with
                  gold. The peonies across this site are lifted from her own
                  canvas.
                </p>
              </div>
              <div className="gallery-strip gap-5 px-5 sm:px-8 lg:gap-16 lg:pr-24">
                {paintings.map(({ src, alt, caption, className, sizes }) => (
                  <figure key={src}>
                    <div className={`relative overflow-hidden ${className}`}>
                      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
                    </div>
                    <figcaption className="mt-4 w-0 min-w-full text-lg">{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="moments" className="bg-petal">
          <div className="mx-auto max-w-[90rem] px-5 pb-16 pt-24 sm:px-8 lg:pt-36">
            <h2 className="font-display text-center text-[clamp(3rem,7vw,6.5rem)] leading-none">
              Moments
            </h2>
            <p className="mx-auto mt-6 max-w-md text-center text-lg leading-8 text-moss">
              Nafisa with Miki and Snowy, in the light of a balcony garden.
            </p>
            <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-[1fr_1.5fr_1fr] lg:items-start lg:gap-x-8">
              {moments.map(({ src, alt, title, copy, className, sizes }) => (
                <figure key={src} className={className}>
                  <div data-reveal="photo" className="photo relative aspect-[3/4] overflow-hidden">
                    <div data-parallax="-16" className="parallax absolute inset-0">
                      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
                    </div>
                  </div>
                  <figcaption className="mt-4">
                    <p className="font-display text-3xl">{title}</p>
                    <p className="mt-1 text-lg text-moss">{copy}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="bg-petal">
        <CatsSitting />
      </div>
      <footer className="on-dark overflow-x-clip bg-leaf text-petal">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-none">
              Nafisa Muniyat
            </p>
            <p className="mt-6 text-lg leading-8">
              Bachelor of Science (Honours) Finance and Investment
              <br />
              UCSI University, Kuala Lumpur, 2023
            </p>
          </div>
          <a href="#top" className="link self-start md:self-end">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
