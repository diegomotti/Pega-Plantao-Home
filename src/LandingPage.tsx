import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"

import type { CSSProperties, ReactNode } from "react"

import PlansSection from "./PlansSection"

const assetPathPrefix = "/assets"

const asset = (name: string) => `${assetPathPrefix}/${name}`

const iconFacialCheckin = asset("icon-facial-checkin.svg")

const iconPieChart = asset("icon-pie-chart.svg")

const hospitalInteriorBackground = asset("background-hospital-interior.jpg")

const microsoftPartnerLogo = asset("logo-microsoft-partner.png")

const godaddySecurityLogo = asset("logo-godaddy-security.png")

const doctorTestimonialBackground = asset("background-doctor-testimonial.jpg")

const dasaTestimonialLogo = asset("logo-dasa-testimonial.png")

const dasaLogo = asset("logo-dasa.png")

const veraCruzHospitalLogo = asset("logo-vera-cruz-hospital.png")

const dfStarLogo = asset("logo-df-star.png")

const institutoResponsabilidadeSocialLogo = asset(
  "logo-instituto-responsabilidade-social.png",
)

const redeAmericasLogo = asset("logo-rede-americas.png")

const hcorLogo = asset("logo-hcor.png")

const unimedLogo = asset("logo-unimed.png")

const hospitalLeforteLogo = asset("logo-hospital-leforte.png")

const americasHealthLogo = asset("logo-americas-health.png")

const financePatternBackground = asset("background-finance-pattern.png")

const mobileScheduleMockup = asset("mockup-mobile-schedule.png")

const heroMobilePhoneShadow = asset("hero-mobile/shadow-hero-phone.svg")

const freeTrialHospitalBackground = asset("background-free-trial-hospital.png")

const tabletScheduleMockup = asset("mockup-tablet-schedule.png")

const iconUsers = asset("icon-users.svg")

const pegaPlantaoHeaderLogo = asset("logo-pega-plantao-header.svg")

const footerMask = asset("mask-footer.svg")

const facebookIcon = asset("social-facebook.svg")

const youtubeIcon = asset("social-youtube.svg")

const instagramIcon = asset("social-instagram.svg")

const linkedinIcon = asset("social-linkedin.svg")

const pegaPlantaoFooterLogo = asset("logo-pega-plantao-footer.svg")

const reviewsGridDecoration = asset("decoration-reviews-grid.svg")

const quoteIcon = asset("icon-quote.svg")

const evolveTogetherArtwork = asset("artwork-vamos-evoluir-juntos.png")

const androidLogo = asset("logo-android.svg")

const appleLogo = asset("logo-apple.svg")

const appRatingArtwork = asset("artwork-app-rating.svg")

const carouselArrowsIcon = asset("icon-carousel-arrows.svg")

const arrowRightIcon = asset("icon-arrow-right.svg")

const featuresSummaryMask = asset("mask-features-summary.svg")

const mobileMockupShadow = asset("shadow-mobile-mockup.svg")

const registeredDoctorsIcon = asset("icon-registered-doctors.svg")

const managedShiftsIcon = asset("icon-managed-shifts.svg")

const freeTrialBannerMask = asset("mask-free-trial-banner.svg")

const bold = "font-['Instrument_Sans:Bold'] font-bold"

const medium = "font-['Instrument_Sans:Medium'] font-medium"

const regular = "font-['Instrument_Sans:Regular'] font-normal"

const fullMask = (url: string): CSSProperties => ({
  maskImage: `url("${url}")`,

  maskSize: "100% 100%",

  maskRepeat: "no-repeat",

  maskPosition: "0 0",
})

type IconProps = {
  icon: "checkinFacial" | "pie"
}

function Icon({ icon }: IconProps) {
  return (
    <div className="relative size-7.5">
      {icon === "checkinFacial" ? (
        <img
          alt=""
          className="block size-full max-w-none"
          src={iconFacialCheckin}
        />
      ) : (
        <div className="absolute inset-[6.67%_6.1%_3.33%_3.33%]">
          <img
            alt=""
            className="block size-full max-w-none"
            src={iconPieChart}
          />
        </div>
      )}
    </div>
  )
}

function YellowButton({
  children,

  className = "",
}: {
  children: ReactNode

  className?: string
}) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center gap-[5px] rounded-full border border-[#d18e00] bg-[#fcb315] px-2.5 py-2 text-center text-pp-palette-gray-700 ${className}`}
    >
      {children}
    </button>
  )
}

const navItems = [
  { id: "home", label: "HOME" },

  { id: "planos", label: "PLANOS E MÓDULOS" },

  { id: "sobre", label: "SOBRE NÓS" },

  { id: "contato", label: "CONTATO" },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)

  const [active, setActive] = useState(() => {
    const hash = window.location.hash.slice(1)

    return navItems.some((item) => item.id === hash) ? hash : "home"
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)

    onScroll()

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <div className="h-32" aria-hidden />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[#e3e3e3] bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div
          className={`mx-auto flex max-w-480 items-center justify-between gap-6 px-4 transition-[height] duration-300 sm:px-10 ${
            scrolled ? "h-20" : "h-32"
          }`}
        >
          <img
            alt="Pega Plantão"
            className="block h-[31.286px] w-62.5 max-w-none shrink-0"
            src={pegaPlantaoHeaderLogo}
          />
          <nav
            className={`hidden items-center gap-6 whitespace-nowrap text-base text-pp-palette-primary-900 lg:flex xl:gap-10 ${medium}`}
          >
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setActive(id)}
                className={
                  active === id
                    ? `rounded-full border border-[#d3d3d3] px-6 py-3 text-pp-palette-primary ${bold}`
                    : "px-6 py-3 border border-transparent rounded-full"
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-stretch">
            <button
              type="button"
              className={`flex items-center justify-center gap-2.5 rounded-l-full bg-[#1678dc] px-5 py-[15px] text-base text-white sm:px-10 ${bold}`}
            >
              <span className="relative block size-5 shrink-0">
                <span className="absolute inset-[10%_0_12.75%_0]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src={iconUsers}
                  />
                </span>
              </span>
              <span className="leading-[18px]">LOGIN</span>
            </button>
            <button
              type="button"
              className={`hidden items-center justify-center rounded-r-full bg-[#fcb315] px-10 py-4 text-base leading-[18px] text-pp-palette-primary-900 sm:flex ${bold}`}
            >
              EXPERIMENTE
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

const slides = [1, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((number) =>
  asset(`slides/slide-${String(number).padStart(2, "0")}.jpg`),
)

function shuffleSlides(previousGroup?: string[]) {
  const shuffled = [...slides]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const currentSlide = shuffled[index]
    shuffled[index] = shuffled[randomIndex]
    shuffled[randomIndex] = currentSlide
  }

  if (previousGroup) {
    return [
      ...shuffled.filter((slide) => !previousGroup.includes(slide)),
      ...shuffled.filter((slide) => previousGroup.includes(slide)),
    ]
  }

  return shuffled
}

function shuffleIndexes(length: number) {
  const shuffled = Array.from({ length }, (_, index) => index)

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const currentIndex = shuffled[index]
    shuffled[index] = shuffled[randomIndex]
    shuffled[randomIndex] = currentIndex
  }

  return shuffled
}

function createSlideGroups(previousGroup?: string[]) {
  const shuffledSlides = shuffleSlides(previousGroup)
  const groupCount = Math.ceil(shuffledSlides.length / 4)
  return Array.from({ length: groupCount }, (_, index) =>
    Array.from(
      { length: 4 },
      (_, slideIndex) => shuffledSlides[(index * 4 + slideIndex) % shuffledSlides.length],
    ),
  )
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    const update = () => setMatches(mediaQuery.matches)

    update()
    mediaQuery.addEventListener("change", update)
    return () => mediaQuery.removeEventListener("change", update)
  }, [query])

  return matches
}

/**
 * Six fixed tiles from the mobile hero frame in Figma (HOME MOBILE, node
 * 1:6638). Each tile crops the portrait photo with the exact offset and
 * scale used by the design, then color grades it with a hard-light overlay.
 */
const mobileHeroTiles: Array<{
  src: string
  style: CSSProperties
}> = [
  {
    src: asset("hero-mobile/tile-1.jpg"),
    style: { width: "107.72%", height: "261.55%", left: "-5%", top: "-47.8%" },
  },
  {
    src: asset("hero-mobile/tile-2.jpg"),
    style: {
      width: "101.67%",
      height: "246.86%",
      left: "-0.95%",
      top: "-36.78%",
    },
  },
  {
    src: asset("hero-mobile/tile-3.jpg"),
    style: {
      width: "119.46%",
      height: "209.71%",
      left: "-9.83%",
      top: "-18.29%",
    },
  },
  {
    src: asset("hero-mobile/tile-4.jpg"),
    style: {
      width: "123.64%",
      height: "217.14%",
      left: "-10.88%",
      top: "-15.14%",
    },
  },
  {
    src: asset("hero-mobile/tile-5.jpg"),
    style: {
      width: "139.33%",
      height: "244.57%",
      left: "-19.04%",
      top: "-17.71%",
    },
  },
  {
    src: asset("hero-mobile/tile-6.jpg"),
    style: {
      width: "161.51%",
      height: "283.43%",
      left: "-31.8%",
      top: "-35.71%",
    },
  },
]

function HeroMobileCollage() {
  return (
    <div className="relative md:hidden">
      <div
        className="grid grid-cols-2 gap-px bg-[#f9f0de]"
        role="img"
        aria-label="Profissionais de saúde"
      >
        {mobileHeroTiles.map(({ src, style }) => (
          <div
            key={src}
            className="relative isolate aspect-[205/150.105] overflow-hidden bg-[#f9f0de]"
          >
            <img
              alt=""
              className="pointer-events-none absolute max-w-none"
              style={style}
              src={src}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#6d8191] mix-blend-hard-light"
            />
          </div>
        ))}
      </div>
      {/*
       * Phone from the same Figma frame (node 1:6941): 140.064 x 338.914 at
       * x=137, y=441 — centered on the 414px canvas, 220px below the collage
       * top (48.55% of its height) and overhanging ~106px past its bottom.
       */}
      <div className="pointer-events-none absolute left-1/2 top-[48.55%] z-[1] w-[33.83%] -translate-x-1/2">
        <div className="relative z-10 aspect-[140.064/338.914] w-full overflow-hidden">
          <img
            alt="Aplicativo Pega Plantão"
            className="absolute left-[-143.09%] top-[-7.58%] h-[113.7%] w-[387.18%] max-w-none"
            src={mobileScheduleMockup}
          />
        </div>
        <img
          alt=""
          aria-hidden="true"
          className="absolute left-[-21.42%] top-[85.87%] z-0 h-[25.24%] w-[157.07%] max-w-none"
          src={heroMobilePhoneShadow}
        />
      </div>
    </div>
  )
}

function Hero() {
  const showSlidesCarousel = useMediaQuery("(min-width: 768px)")
  const [slideState, setSlideState] = useState(() => ({
    groups: createSlideGroups(),
    groupIndex: 0,
    backgroundGroup: null as string[] | null,
    revealOrder: shuffleIndexes(4),
    revealedCount: 4,
  }))
  const [isPaused, setIsPaused] = useState(false)
  const [settledSlides, setSettledSlides] = useState<string[]>([])
  const currentGroup = slideState.groups[slideState.groupIndex]
  const currentGroupReady = currentGroup.every((slide) =>
    settledSlides.includes(slide),
  )

  const markSlideSettled = (slide: string) => {
    setSettledSlides((current) =>
      current.includes(slide) ? current : [...current, slide],
    )
  }

  useEffect(() => {
    if (
      isPaused ||
      !currentGroupReady ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const delay =
      slideState.revealedCount < 4 ? 700 + Math.random() * 1800 : 3000
    const timeoutId = window.setTimeout(() => {
      if (slideState.revealedCount < 4) {
        setSlideState({
          ...slideState,
          revealedCount: slideState.revealedCount + 1,
        })
        return
      }

      const nextGroupIndex = slideState.groupIndex + 1
      if (nextGroupIndex < slideState.groups.length) {
        setSlideState({
          ...slideState,
          groupIndex: nextGroupIndex,
          backgroundGroup: slideState.groups[slideState.groupIndex],
          revealOrder: shuffleIndexes(4),
          revealedCount: 0,
        })
        return
      }

      setSlideState({
        groups: createSlideGroups(slideState.groups[slideState.groupIndex]),
        groupIndex: 0,
        backgroundGroup: slideState.groups[slideState.groupIndex],
        revealOrder: shuffleIndexes(4),
        revealedCount: 0,
      })
    }, delay)

    return () => window.clearTimeout(timeoutId)
  }, [currentGroupReady, isPaused, slideState])

  return (
    <section id="home">
      <div className="px-4 pt-8 pb-4 text-center">
        <p
          className={`${regular} text-4xl tracking-tighter text-pp-palette-primary-900`}
        >
          Venha para o
        </p>
        <h1
          className={`${regular} text-5xl tracking-tighter text-pp-label-primary sm:text-8xl xl:text-[120px] xl:leading-[125px]`}
        >
          <strong className="text-pp-palette-primary-700">Líder</strong> em
          Gestão de Escalas
        </h1>
      </div>
      <div className="mt-4">
        {showSlidesCarousel ? (
          <div
            className="relative grid grid-cols-2 gap-0.5 bg-[#f9f0de] lg:grid-cols-4"
            role="region"
            aria-label="Fotos de profissionais de saúde"
            aria-roledescription="carrossel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {slideState.backgroundGroup && (
              <div
                className="relative col-span-full row-start-1 row-end-2 grid grid-cols-2 gap-0.5 lg:grid-cols-4"
                aria-hidden="true"
              >
                {slideState.backgroundGroup.map((slide) => (
                  <div
                    key={slide}
                    className="relative h-87.5 w-full overflow-hidden bg-[#f9f0de]"
                  >
                    <img
                      alt=""
                      className="pointer-events-none absolute inset-0 size-full object-cover"
                      src={slide}
                    />
                  </div>
                ))}
              </div>
            )}
            <div className="relative z-10 col-span-full row-start-1 row-end-2 grid grid-cols-2 gap-0.5 lg:grid-cols-4">
              {currentGroup.map((slide, slideIndex) => {
                const isRevealed =
                  (slideState.backgroundGroup !== null || currentGroupReady) &&
                  slideState.revealOrder
                    .slice(0, slideState.revealedCount)
                    .includes(slideIndex)

                return (
                  <div
                    key={slide}
                    className={`relative h-87.5 w-full overflow-hidden bg-[#f9f0de] transition-opacity duration-700 motion-reduce:transition-none ${
                      isRevealed ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      alt=""
                      className="pointer-events-none absolute inset-0 size-full object-cover"
                      src={slide}
                      onLoad={() => markSlideSettled(slide)}
                      onError={() => {
                        console.error(
                          `Não foi possível carregar a imagem: ${slide}`,
                        )
                        markSlideSettled(slide)
                      }}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <HeroMobileCollage />
        )}
      </div>
      <div className="relative z-10 -mb-10 mt-8 flex justify-center lg:-mt-8">
        <YellowButton className={`px-8 py-4 text-xl ${bold}`}>
          COMECE AGORA!
        </YellowButton>
      </div>
    </section>
  )
}

type FeatureColumnProps = {
  icon: ReactNode

  title: ReactNode

  bullets: string[]
}

function FeatureColumn({ icon, title, bullets }: FeatureColumnProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-5">
        <div className="flex h-20 w-12 shrink-0 items-center justify-center rounded-[7px] border-2 border-[#c0c7d0]">
          {icon}
        </div>
        <div
          className={`${bold} text-2xl leading-[28px] tracking-[-0.3px] text-pp-palette-primary`}
        >
          {title}
        </div>
      </div>
      <ul
        className={`${medium} mt-9 flex list-disc flex-col gap-5 ps-6 text-base leading-[20px] text-pp-palette-gray`}
      >
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  )
}

function Stat({
  icon,

  value,

  label,
}: {
  icon: ReactNode

  value: string

  label: string
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-5">
        {icon}
        <p
          className={`${bold} text-4xl leading-[62px] tracking-[-0.8px] text-pp-palette-primary-900 sm:text-6xl`}
        >
          {value}
          <span className="text-pp-palette-tertiary">+</span>
        </p>
      </div>
      <p
        className={`${regular} text-2xl tracking-[-0.3px] text-pp-palette-primary sm:text-3xl`}
      >
        {label}
      </p>
    </div>
  )
}

function Features() {
  return (
    <section className="bg-gradient-to-b from-[#f2fbff] to-white pb-16 pt-20">
      <h2
        className={`${regular} px-4 text-center text-4xl tracking-tighter text-pp-palette-primary-900 md:text-[50px]`}
      >
        Gestão de <span className="text-pp-palette-primary">equipes</span> e{" "}
        <span className="text-pp-palette-primary">plantões</span> efetiva
      </h2>

      <div className="mx-auto mt-11 max-w-300 px-4 xl:px-0 pt-6">
        <div className="grid gap-10 rounded-t-[20px] bg-white px-6 pb-10 pt-16 shadow-[15px_15px_80px_0px_rgba(0,0,0,0.1)] lg:min-h-115 lg:grid-cols-[1fr_274px_1fr] lg:gap-12 lg:px-12">
          <FeatureColumn
            icon={<Icon icon="checkinFacial" />}
            title={
              <>
                <p>
                  Check-in <span className={`${regular}`}>e</span> Check-out
                </p>
                <p className={regular}>facial, no app ou na web</p>
              </>
            }
            bullets={[
              "Registro de Entrada e Saída com 3 tipos de validação;",

              "Visão das escalas disponível na palma da mão e em tempo real;",

              "Provisionamento;",

              "Controle de remuneração de cada equipe;",

              "Atendemos clientes com equipes entre 30 e 50 mil profissionais.",
            ]}
          />

          <div className="relative order-first flex justify-center -mt-21 -mb-15 lg:-mb-55 lg:[order:unset]">
            <div className="relative z-10 h-165 w-68.5 shrink-0 overflow-hidden">
              <img
                alt="Aplicativo Pega Plantão"
                className="pointer-events-none absolute left-[-143.09%] top-[-50px] h-[113.71%] w-[387.18%] max-w-none"
                src={mobileScheduleMockup}
              />
            </div>
            <div className="pointer-events-none absolute -bottom-[19px] left-1/2 hidden h-12.5 w-[313px] -translate-x-1/2 lg:block">
              <div className="absolute inset-[-60%_-9.58%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src={mobileMockupShadow}
                />
              </div>
            </div>
          </div>

          <FeatureColumn
            icon={<Icon icon="pie" />}
            title={
              <>
                <p>
                  <span className={regular}>Gerencie</span> trocas, folgas
                </p>
                <p>
                  <span className={regular}>e antecipe</span> decisões
                </p>
              </>
            }
            bullets={[
              "Invista seu tempo no que não consegue; automatizar. As escalas deixe conosc",

              "40+ relatórios com 1 clique;",

              "Cálculo de valores brutos e líquidos;",

              "Integrações com diferentes softwares;",

              "A solução ideal para plantões médicos, assistenciais, entre outros.",
            ]}
          />
        </div>

        <div className="relative flex h-auto flex-col items-center justify-between gap-6 overflow-hidden rounded-b-[20px] px-8 py-8 text-center sm:flex-row sm:text-left lg:h-40 lg:px-15 lg:py-0">
          <div
            className="absolute inset-0 bg-[#1678dc]"
            style={fullMask(featuresSummaryMask)}
          >
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover opacity-50 mix-blend-lighten"
              src={financePatternBackground}
            />
          </div>
          <p
            className={`${medium} relative text-[38px] leading-[36px] tracking-[-0.3px] text-white`}
          >
            O que você está
            <br />
            <span className={bold}>esperando</span>?
          </p>
          <YellowButton className={`relative h-12.5 w-71 shrink-0`}>
            <span className={`${medium} text-base`}>SOLICITE UM </span>
            <span className={`${bold} text-base`}>TESTE GRÁTIS</span>
          </YellowButton>
        </div>

        <div className="mt-13 flex flex-col items-center justify-center gap-10 md:flex-row md:gap-24">
          <Stat
            icon={
              <img
                alt=""
                className="block size-15 max-w-none"
                src={registeredDoctorsIcon}
              />
            }
            value="300 mil"
            label="médicos cadastrados"
          />
          <Stat
            icon={
              <img
                alt=""
                className="block size-13.5 max-w-none"
                src={managedShiftsIcon}
              />
            }
            value="50 milhões"
            label="plantões gerenciados"
          />
        </div>
      </div>
    </section>
  )
}

type LogoProps = {
  src: string

  width: number

  height: number

  crop?: CSSProperties
}

function Logo({ src, width, height, crop }: LogoProps) {
  return (
    <div className="relative shrink-0" style={{ width, height }}>
      {crop ? (
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="pointer-events-none absolute max-w-none"
            src={src}
            style={crop}
          />
        </div>
      ) : (
        <img
          alt=""
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={src}
        />
      )}
    </div>
  )
}

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-x-22 pr-22"
    >
      <Logo src={dasaLogo} width={165.161} height={45} />
      <Logo src={veraCruzHospitalLogo} width={217.13} height={55} />
      <Logo src={dfStarLogo} width={172.385} height={65} />
      <Logo
        src={institutoResponsabilidadeSocialLogo}
        width={260.339}
        height={60}
        crop={{ height: "322.03%", left: 0, top: "-114.83%", width: "100%" }}
      />
      <Logo src={redeAmericasLogo} width={207} height={60} />
      <Logo
        src={hcorLogo}
        width={149.968}
        height={85}
        crop={{
          height: "157.89%",

          left: "-10.11%",

          top: "-28.95%",

          width: "120.58%",
        }}
      />
      <Logo
        src={unimedLogo}
        width={200.278}
        height={70}
        crop={{
          height: "347.22%",

          left: "-10.68%",

          top: "-123.61%",

          width: "121.36%",
        }}
      />
      <Logo
        src={hospitalLeforteLogo}
        width={167}
        height={70}
        crop={{
          height: "171.43%",

          left: "-16.77%",

          top: "-35.71%",

          width: "131.74%",
        }}
      />
      <Logo src={americasHealthLogo} width={290.309} height={55} />
    </div>
  )
}

function Logos() {
  return (
    <section
      id="quem-usa"
      className="overflow-hidden border-t border-[#bcf2ff] bg-white py-[70px]"
    >
      <div className="logo-marquee flex w-max">
        <LogoGroup />
        <LogoGroup hidden />
      </div>
    </section>
  )
}

function FreeTrialBanner() {
  return (
    <section className="relative">
      <div
        className="absolute inset-x-0 bottom-0 top-0 overflow-hidden bg-[#1678dc] lg:bottom-16.5 lg:top-8.5"
        style={fullMask(freeTrialBannerMask)}
      >
        <img
          alt=""
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover opacity-80 mix-blend-luminosity"
          src={freeTrialHospitalBackground}
        />
        <div
          className="absolute inset-0 opacity-60 mix-blend-multiply"
          style={{
            backgroundImage:
              "linear-gradient(245.4deg, rgb(22, 120, 220) 13.225%, rgb(68, 113, 214) 54.42%, rgb(75, 147, 112) 94.589%)",
          }}
        />
      </div>
      <div className="relative mx-auto flex max-w-300 flex-col items-center gap-8 px-4 text-center lg:min-h-100 lg:flex-row lg:py-0 lg:text-left xl:px-0">
        <div
          className={`${regular} relative mb-14 z-10 text-white tracking-[-0.8px] lg:w-[222px] lg:shrink-0 lg:whitespace-nowrap`}
        >
          <p className="text-4xl leading-[58px] sm:text-[50px]">
            Vamos fazer um
          </p>
          <p className="text-5xl leading-[58px] sm:text-6xl">
            <span className={`${bold} text-white`}>teste grátis</span>?
          </p>
        </div>
        <div className="relative hidden h-100 w-[634px] shrink-0 overflow-hidden lg:block">
          <img
            alt="Escala no tablet"
            className="pointer-events-none absolute left-[-11%] top-[-11.3%] h-[116.38%] w-[130.36%] max-w-none"
            src={tabletScheduleMockup}
          />
        </div>
        <div className="relative mb-10 z-10 flex flex-col items-center gap-7.5 lg:flex-1">
          <p
            className={`${bold} text-2xl leading-[26px] tracking-[-0.3px] text-white lg:text-center`}
          >
            <span className={regular}>Nós podemos melhorar a</span>
            <br />
            gestão da sua equipe ;)
          </p>
          <YellowButton className="h-12.5 w-71">
            <span className={`${bold} text-base`}>EXPERIMENTE</span>
            <span> POR 30 DIAS</span>
          </YellowButton>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({
  title,

  body,

  author,

  className = "",
}: {
  title: string

  body: string

  author: string

  className?: string
}) {
  return (
    <div
      className={`flex w-full flex-col gap-2.5 overflow-hidden rounded-[20px] bg-[#f3f3f3] p-7.5 lg:h-57.5 ${className}`}
    >
      <p
        className={`${bold} text-2xl tracking-[-0.3px] text-pp-palette-primary`}
      >
        {title}
      </p>
      <p className={`${medium} text-sm text-pp-palette-gray`}>{body}</p>
      <p
        className={`${bold} text-base leading-[26px] tracking-[-0.2px] text-pp-palette-primary`}
      >
        {author}
      </p>
    </div>
  )
}

const companyTestimonials = [
  {
    quote:
      "Para nós do CRP Repasse Médico, o formato de remuneração da plataforma é simples e objetivo, dando uma ampla visão dos plantões pagos através dos relatórios, além da integração com sistemas de grande porte de pagamento, como Tasy e SoulMV.",
    author: "Wagner Oliveira",
    role: "Gestor do Repasse Médicos - Hospitais DASA",
    logo: dasaTestimonialLogo,
    logoAlt: "DASA",
    logoClassName:
      "pointer-events-none absolute left-0 top-[-42.77%] h-[185.55%] w-full max-w-none",
  },
  // Placeholder content: replace with real testimonials
  {
    quote:
      "Depoimento de exemplo: a plataforma trouxe mais previsibilidade para a gestão das escalas e agilidade no fechamento dos plantões.",
    author: "Nome do Gestor",
    role: "Cargo - Hospital Vera Cruz",
    logo: veraCruzHospitalLogo,
    logoAlt: "Hospital Vera Cruz",
    logoClassName:
      "pointer-events-none absolute inset-0 size-full max-w-none object-contain",
  },
  {
    quote:
      "Depoimento de exemplo: a integração e os relatórios simplificaram o controle financeiro e a comunicação com os profissionais.",
    author: "Nome do Gestor",
    role: "Cargo - Rede Américas",
    logo: redeAmericasLogo,
    logoAlt: "Rede Américas",
    logoClassName:
      "pointer-events-none absolute inset-0 size-full max-w-none object-contain",
  },
]

const reviews = [
  {
    title: "Indispensável",

    body: "Aplicativo excelente! Organização, seriedade, muito fácil e seguro para o médico se manter informado e cumprir com seus compromissos. Nos ajuda a responsabilizarnos com os plantões, facilitando a interação com os colegas e também assumir plantões anunciados. Utilizo desde 2023 e tem sido um instrumento indispensável em meu trabalho. PARABÉNS! NOTA 10!",

    author: "- Alicia Gell (Médica)",
  },

  {
    title: "Otimiza o nosso tempo",

    body: "Extremamente eficiente e necessário para a organização das escalas. A praticidade na visualização e troca de plantões traz mais autonomia ao profissional, contribuindo para a segurança e continuidade da assistência. A transparência nas informações e a facilidade de uso tornam o processo muito mais ágil, otimizando o tempo, algo tão valioso na nossa rotina.",

    author: "- Jacqueline Miguez (Médica)",
  },

  {
    title: "Mais praticidade no dia a dia",

    body: "Consigo acompanhar minha escala e organizar meus plantões com muito mais facilidade. O aplicativo é simples de usar e ajuda bastante na comunicação com a equipe. Recomendo para quem busca mais praticidade na rotina.",

    author: "- Mariana Costa (Médica)",
  },
]

function RatingCard() {
  return (
    <div className="relative z-10 flex w-full flex-col items-center overflow-hidden rounded-[20px] bg-white pt-[21px] shadow-[19px_35px_88px_0px_rgba(34,142,154,0.25)] lg:-ml-64 lg:h-105 lg:w-[335px] lg:shrink-0">
      <p
        className={`${regular} text-[32px] leading-[42px] tracking-[-0.8px] text-pp-palette-primary`}
      >
        <span className={bold}>300mil</span>
        <span className={`${bold} text-pp-palette-tertiary`}>+</span> downloads
      </p>
      <p
        className={`${regular} mt-1 text-center text-[22px] leading-[26px] tracking-[-0.3px] text-pp-palette-secondary`}
      >
        o app mais utilizado e
        <br />
        com a melhor nota!
      </p>
      <img
        alt=""
        className="mt-[35px] block h-[145.948px] w-60 max-w-none"
        src={appRatingArtwork}
      />
      <p
        className={`${bold} mt-1.5 text-sm leading-[42px] tracking-[8px] text-pp-palette-primary`}
      >
        BAIXE AGORA
      </p>
      <div className="mt-6 flex w-full gap-px lg:mt-auto">
        <button
          type="button"
          className={`flex h-12.5 flex-[1.3] items-center justify-center gap-2.5 bg-[#1678dc] text-lg text-white`}
        >
          <img
            alt=""
            className="block h-5 max-w-none"
            src={androidLogo}
          />
          Android
        </button>
        <button
          type="button"
          className={`flex h-12.5 flex-1 items-center justify-center gap-2.5 bg-pp-palette-primary text-lg text-white`}
        >
          <img
            alt=""
            className="block h-5 max-w-none"
            src={appleLogo}
          />
          iOS
        </button>
      </div>
    </div>
  )
}

function Reviews() {
  const [activeReview, setActiveReview] = useState(0)
  const [isReviewHovered, setIsReviewHovered] = useState(false)
  const [isReviewFocused, setIsReviewFocused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  const reviewTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener("change", updatePreference)
    return () => mediaQuery.removeEventListener("change", updatePreference)
  }, [])

  const showNextReview = useCallback(() => {
    const track = reviewTrackRef.current

    if (!track) return

    const firstCard = track.querySelector<HTMLElement>("[data-review-card]")

    if (!firstCard) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0

    const nextReview = (activeReview + 1) % reviews.length

    track.scrollTo({
      left: nextReview * (firstCard.offsetWidth + gap),

      behavior: prefersReducedMotion ? "auto" : "smooth",
    })

    setActiveReview(nextReview)
  }, [activeReview, prefersReducedMotion])

  useEffect(() => {
    if (isReviewHovered || isReviewFocused || prefersReducedMotion) {
      return
    }

    const timeoutId = window.setTimeout(showNextReview, 6000)
    return () => window.clearTimeout(timeoutId)
  }, [isReviewHovered, isReviewFocused, prefersReducedMotion, showNextReview])

  const [activeCompany, setActiveCompany] = useState(0)

  const showCompany = (direction: number) =>
    setActiveCompany(
      (current) =>
        (current + direction + companyTestimonials.length) %
        companyTestimonials.length,
    )

  const company = companyTestimonials[activeCompany]

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-300 px-4 pt-10 xl:px-0">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-0">
          <div className="flex flex-col lg:w-[1120px] lg:shrink-0">
            <h2
              className={`${regular} text-3xl tracking-[-0.8px] text-pp-palette-primary sm:text-4xl lg:mt-8`}
            >
              Os <span className={bold}>profissionais</span> andam comentando...
            </h2>
            <div
              className="relative mt-8 w-full lg:max-w-[800px]"
              role="region"
              aria-label="Depoimentos de profissionais"
              aria-roledescription="carrossel"
              onMouseEnter={() => setIsReviewHovered(true)}
              onMouseLeave={() => setIsReviewHovered(false)}
              onFocus={() => setIsReviewFocused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsReviewFocused(false)
                }
              }}
            >
              <div
                ref={reviewTrackRef}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pr-[15vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:pr-[250px]"
                onScroll={(event) => {
                  const track = event.currentTarget

                  const firstCard =
                    track.querySelector<HTMLElement>("[data-review-card]")

                  if (!firstCard) return

                  const gap =
                    Number.parseFloat(getComputedStyle(track).columnGap) || 0

                  const step = firstCard.offsetWidth + gap

                  setActiveReview(Math.round(track.scrollLeft / step))
                }}
              >
                {reviews.map((review) => (
                  <div
                    key={review.author}
                    data-review-card
                    className="w-[min(550px,85vw)] shrink-0 snap-start"
                  >
                    <ReviewCard {...review} className="min-h-[230px]" />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-80 bg-gradient-to-l from-white/100 to-transparent" />
              <button
                type="button"
                aria-label={`Próximo depoimento: ${reviews[(activeReview + 1) % reviews.length].title}`}
                onClick={showNextReview}
                className="absolute right-0 top-1/2 z-20 flex h-12 w-10 -translate-y-1/2 items-center justify-center"
              >
                <img
                  alt=""
                  className="block h-10 w-[21px] max-w-none -scale-x-100"
                  src={arrowRightIcon}
                />
              </button>
            </div>
            <h2
              className={`${regular} mt-[46px] text-3xl tracking-[-0.8px] text-pp-palette-primary sm:text-4xl`}
            >
              Por quê as <span className={bold}>empresas</span> escolhem o Pega
              Plantão?
            </h2>
          </div>
          <RatingCard />
        </div>
      </div>

      <div className="relative mt-8 overflow-hidden">
        <div className="absolute inset-0 bg-[#ffcb59]" />
        <div className="absolute left-[calc(50%-11px)] top-0 hidden h-full w-[727px] opacity-75 mix-blend-multiply lg:block">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={doctorTestimonialBackground}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1920 440' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-1.45 23.1 -100.8 -6.3273 1207 203.5)'><stop stop-color='rgba(255,203,89,0)' offset='0'/><stop stop-color='rgba(255,203,89,1)' offset='1'/></radialGradient></defs></svg>\")",

            backgroundSize: "100% 100%",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(93.8deg, rgba(255, 203, 89, 0) 82.193%, rgb(255, 203, 89) 86.804%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(268.2deg, rgba(255, 203, 89, 0) 33.037%, rgba(252, 179, 21, 0) 33.037%, rgb(255, 203, 89) 50.612%)",
          }}
        />
        <div className="absolute inset-0 opacity-33 mix-blend-multiply">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover object-[50%_70%]"
            src={hospitalInteriorBackground}
          />
        </div>
        <img
          alt=""
          className="pointer-events-none absolute left-[calc(50%+349px)] top-25 hidden size-50 max-w-none lg:block"
          src={reviewsGridDecoration}
        />

        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-full bg-[#f3f3f3] lg:w-[calc(50%+225px)]" />
          <div
            className="relative mx-auto flex max-w-300 gap-10 px-4 py-14 xl:px-0"
            role="region"
            aria-label="Depoimentos de empresas"
            aria-roledescription="carrossel"
          >
            <div className="hidden w-25 shrink-0 flex-col justify-between sm:flex">
              <img
                alt=""
                className="block w-25 max-w-none"
                src={quoteIcon}
              />
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  aria-label="Depoimento anterior"
                  onClick={() => showCompany(-1)}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <img
                    alt=""
                    className="block h-10 w-[21px] max-w-none"
                    src={arrowRightIcon}
                  />
                </button>
                <button
                  type="button"
                  aria-label="Próximo depoimento"
                  onClick={() => showCompany(1)}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <img
                    alt=""
                    className="block h-10 w-[21px] max-w-none -scale-x-100"
                    src={arrowRightIcon}
                  />
                </button>
              </div>
            </div>
            <div
              key={activeCompany}
              className="flex min-h-[200px] min-w-0 flex-1 flex-col justify-between lg:max-w-[633px]"
              aria-live="polite"
            >
              <p
                className={`${medium} text-base leading-[22px] text-pp-palette-gray lg:max-w-[565px]`}
              >
                {`${company.quote} " `}
              </p>
              <div className="mt-[26px] flex items-end justify-between gap-6">
                <div>
                  <p
                    className={`${bold} text-[22px] leading-[26px] tracking-[-0.3px] text-pp-palette-primary`}
                  >
                    {company.author}
                  </p>
                  <p
                    className={`${medium} text-base leading-[24px] text-pp-palette-gray`}
                  >
                    {company.role}
                  </p>
                </div>
                <div className="relative h-20 w-50 shrink-0 overflow-hidden rounded-[10px]">
                  <img
                    alt={company.logoAlt}
                    className={company.logoClassName}
                    src={company.logo}
                  />
                </div>
              </div>
              <div className="mt-6 flex items-center gap-6 sm:hidden">
                <button
                  type="button"
                  aria-label="Depoimento anterior"
                  onClick={() => showCompany(-1)}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <img
                    alt=""
                    className="block h-10 w-[21px] max-w-none"
                    src={arrowRightIcon}
                  />
                </button>
                <button
                  type="button"
                  aria-label="Próximo depoimento"
                  onClick={() => showCompany(1)}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <img
                    alt=""
                    className="block h-10 w-[21px] max-w-none -scale-x-100"
                    src={arrowRightIcon}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto flex h-[190px]"></div>
      </div>
    </section>
  )
}

function Footer() {
  const links = [
    "Gestão de Escalas",

    "Blog",

    "Central de Ajuda",

    "Novidades",

    "Quem Somos",

    "Perguntas Frequentes",

    "Política de Cookies",

    "Política de Privacidade",

    "Termos de Uso",
  ]

  return (
    <footer
      id="contato"
      className="relative overflow-x-clip bg-[#041326] lg:min-h-165"
    >
      <div
        id="artwork"
        className="absolute left-1/2 z-20 -mt-25 w-[min(96%,1200px)] -translate-x-1/2"
      >
        <img
          alt="Vamos evoluir juntos?"
          className="block h-auto w-full"
          src={evolveTogetherArtwork}
        />
      </div>
      <div
        className="absolute inset-0 opacity-50 mix-blend-overlay"
        style={fullMask(footerMask)}
      >
        <img
          alt=""
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover object-[50%_65%]"
          src={hospitalInteriorBackground}
        />
      </div>

      <div className="relative mx-auto max-w-300 px-4 pb-16 pt-20 xl:px-0">
        <div className="flex justify-center">
          <a className="rounded-full bg-[#fcb315] px-6 py-5 text-center text-2xl text-pp-palette-primary-900 sm:px-15 sm:text-[40px]">
            <span className={`${bold} leading-[40px]`}>EXPERIMENTE. </span>
            <span className={`${regular} leading-[40px]`}>COMECE AGORA!</span>
          </a>
        </div>

        <div className="mt-[73px] grid gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-start">
            <img
              alt="Pega Plantão"
              className="block h-[31.286px] w-62.5 max-w-none"
              src={pegaPlantaoFooterLogo}
            />
            <p className="mt-7 w-85.5 max-w-full font-['Roboto:Medium'] text-xs font-medium leading-[16px] text-pp-palette-tertiary">
              O Pega Plantão é uma solução eficaz para gestão de escalas,
              plantões e profissionais que utiliza uma plataforma inteligente na
              nuvem e aplicativos, eliminando erros de gestão, comunicação e
              pagamentos.
            </p>
            <div className="mt-[55px] flex items-center gap-10">
              <img
                alt="Instagram"
                className="block size-6 max-w-none"
                src={instagramIcon}
              />
              <img
                alt="Facebook"
                className="block h-5.5 w-[11.407px] max-w-none"
                src={facebookIcon}
              />
              <img
                alt="LinkedIn"
                className="block h-5.5 w-[20.842px] max-w-none"
                src={linkedinIcon}
              />
              <img
                alt="YouTube"
                className="block h-4.5 w-[23.992px] max-w-none"
                src={youtubeIcon}
              />
            </div>
            <p className="mt-[38px] font-['Roboto:Medium'] text-xs font-medium leading-[16px] text-pp-palette-tertiary">
              © Pega Plantão. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div
              className={`${bold} w-[351px] max-w-full text-center text-lg text-white`}
            >
              <p className="leading-[22px]">Sua informação segura:</p>
              <p className="leading-[22px]">
                <span className={regular}>Estamos adequados as normas da </span>
                <span className="text-pp-palette-tertiary underline">LGPD</span>
              </p>
            </div>
            <img
              alt="Microsoft Partner"
              className="mt-[43px] block h-[55.51px] w-50 max-w-none object-cover"
              src={microsoftPartnerLogo}
            />
            <img
              alt="GoDaddy Security"
              className="mt-[50px] block h-13.5 w-62 max-w-none object-cover"
              src={godaddySecurityLogo}
            />
          </div>

          <div className={`${medium} flex flex-col lg:items-end lg:text-right`}>
            <p className={`${bold} text-xl leading-[24px] text-white`}>
              A EMPRESA
            </p>
            <ul className="mt-[35px] text-base leading-[22px] text-pp-palette-tertiary">
              {links.map((link) => (
                <li key={link} className={regular}>
                  {link}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page || !("IntersectionObserver" in window)) return

    const sections = page.querySelectorAll<HTMLElement>(
      ":scope > section, :scope > #planos",
    )
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("section-reveal-pending")
          observer.unobserve(entry.target)
        }
      })
    })

    sections.forEach((section) => {
      section.classList.add("section-reveal", "section-reveal-pending")
      observer.observe(section)
    })

    return () => {
      observer.disconnect()
      sections.forEach((section) =>
        section.classList.remove("section-reveal", "section-reveal-pending"),
      )
    }
  }, [])

  return (
    <div ref={pageRef} className="relative w-full overflow-x-clip bg-white">
      <Header />
      <Hero />
      <Features />
      <Logos />
      <div id="planos" className="border-t border-[#bcf2ff]">
        <PlansSection />
      </div>
      <FreeTrialBanner />
      <Reviews />
      <Footer />
    </div>
  )
}
