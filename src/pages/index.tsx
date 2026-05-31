import * as React from "react"
import { useEffect, useRef } from "react"
import type { HeadFC, PageProps } from "gatsby"
import bg from "../images/bg.jpeg"
import bgbw from "../images/bgbw.jpeg"

const BG_NAT_W = 900
const BG_NAT_H = 1600
const BG_ASPECT = BG_NAT_H / BG_NAT_W

const VB_W = 338
const VB_H = 600

const CLOUD_W = 320
const CLOUD_H = (CLOUD_W * VB_H) / VB_W

const CLOUD_PATH =
  "M1910 4335 c-150 -41 -325 -158 -415 -276 -59 -79 -110 -185 -136 -286 -24 -98 -43 -289 -35 -373 l6 -65 -22 30 c-101 134 -178 204 -282 258 -55 28 -70 31 -151 32 -81 0 -95 -3 -143 -29 -66 -37 -117 -92 -151 -165 -23 -49 -26 -69 -26 -161 0 -112 18 -201 61 -299 13 -29 24 -55 24 -57 0 -1 -24 8 -54 22 -238 109 -459 -3 -474 -240 -6 -92 11 -168 55 -259 46 -92 145 -192 234 -236 130 -63 95 -62 1327 -59 1229 4 1152 0 1290 65 72 34 169 130 204 203 114 239 11 549 -205 612 -92 27 -246 3 -322 -48 -11 -8 -22 -14 -26 -14 -3 0 0 35 7 78 51 290 33 596 -47 812 -73 197 -196 343 -353 421 -88 43 -91 44 -200 46 -75 2 -129 -2 -166 -12z"

const CLOUD_TF = "translate(0,600) scale(0.1,-0.1)"

const pageStyles: React.CSSProperties = {
  margin: 0,
  padding: 0,
  background: "#111",
  width: "100%",
  overflowX: "hidden",
}

const wrapperStyles: React.CSSProperties = {
  position: "relative",
  width: "100%",
  overflow: "hidden",
}

const bgImgStyles: React.CSSProperties = {
  display: "block",
  width: "100%",
  height: "auto",
}

const svgStyles: React.CSSProperties = {
  position: "fixed",
  top: "50%",
  left: "50%",
  width: `${CLOUD_W}px`,
  height: `${CLOUD_H}px`,
  transform: "translate(-50%, -50%)",
  pointerEvents: "none",
  zIndex: 10,
}

const IndexPage: React.FC<PageProps> = () => {
  const imgRef = useRef<SVGImageElement | null>(null)

  useEffect(() => {
    const node = imgRef.current
    if (!node) return

    const scale = CLOUD_W / VB_W
    let ticking = false

    const update = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const sy = window.scrollY

      const imgWpx = vw
      const imgHpx = vw * BG_ASPECT
      const imgXpx = -vw / 2 + CLOUD_W / 2
      const imgYpx = -vh / 2 + CLOUD_H / 2 - sy

      node.setAttribute("x", String(imgXpx / scale))
      node.setAttribute("y", String(imgYpx / scale))
      node.setAttribute("width", String(imgWpx / scale))
      node.setAttribute("height", String(imgHpx / scale))

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <main style={pageStyles}>
      <div style={wrapperStyles}>
        <img src={bgbw} alt="" style={bgImgStyles} />
      </div>
      <svg
        style={svgStyles}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <clipPath id="cloudclip" clipPathUnits="userSpaceOnUse">
            <path d={CLOUD_PATH} transform={CLOUD_TF} />
          </clipPath>
        </defs>
        <g clipPath="url(#cloudclip)">
          <image
            ref={imgRef}
            href={bg}
            xlinkHref={bg}
            preserveAspectRatio="none"
            x="0"
            y="0"
            width={VB_W}
            height={VB_H}
          />
        </g>
        <g
          transform={CLOUD_TF}
          fill="none"
          stroke="#000000"
          strokeWidth="40"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d={CLOUD_PATH} />
        </g>
      </svg>
    </main>
  )
}

export default IndexPage

export const Head: HeadFC = () => <title>Scroll Marcos</title>
