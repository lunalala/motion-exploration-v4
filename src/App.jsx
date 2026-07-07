import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const designWidth = 1440;
const designHeight = 800;
const logoWidth = 485;
const logoHeight = 450;
const logoX = (designWidth - logoWidth) / 2;
const logoY = (designHeight - logoHeight) / 2;
const dotCenterX = 425.54;
const dotCenterY = 59.22;
const dotBoundsX = 366.33;
const dotBoundsY = 0;

const stageScrollDistance = '290%';
const stageTwoEnd = 1;
const stageThreeEnd = 2.15;
const finalLogoScale = 1.18;
const finalLogoOffsetX = 92;
const finalDotScale = 24;

const ribbonPath =
  'M77.6837 5.39333C84.1828 4.8282 95.8512 5.41266 102.331 6.13008C137.557 10.0293 172.246 22.7217 203.389 39.3166C209.463 42.5534 219.689 48.0967 224.843 52.2637C218.406 57.2993 210.957 61.9868 204.185 67.0622C185.404 56.6053 162.231 46.674 141.29 41.8465C124.95 38.08 105.42 35.9079 90.5996 45.3721C82.1415 50.7733 76.3968 59.848 74.471 69.6359C68.102 102.006 84.1205 144.328 101.23 170.922C102.893 168.842 104.815 166.637 106.658 164.661C165.606 101.431 236.668 42.633 320.959 17.9142C324.077 17.0001 332.215 14.6368 334.881 15.1729C335.405 15.6032 335.494 15.6606 335.574 16.3719C335.706 17.5282 335.33 18.8282 334.997 19.9351C334.162 22.7134 326.51 43.2983 325.522 44.1771C323.701 45.797 320.551 46.714 318.285 47.5122C302.913 52.9293 288.163 58.7892 273.514 65.9859C263.279 71.0151 253.469 76.4692 243.651 82.2558C238.731 85.1542 233.76 87.9992 229.006 91.1654C198.799 111.286 169.832 137.833 144.539 163.858C135.147 173.523 125.117 183.348 116.985 194.114C120.831 198.675 124.253 203.664 128.101 208.256C142.948 226.243 158.769 243.404 175.491 259.662C183.275 267.298 191.24 274.747 199.381 281.999C203.644 285.802 208.295 289.382 212.359 293.382C213.17 294.179 213.957 295.082 214.433 296.127C214.9 297.15 214.848 298.093 214.452 299.132C210.877 308.517 169.821 335.038 159.261 339.787C154.486 336.636 145.657 328.114 141.188 323.913C116.428 300.548 93.5196 275.297 72.6693 248.387C71.3687 249.668 70.2864 251.118 69.2337 252.609C51.2478 278.045 34.1803 318.691 39.7407 350.394C41.4756 360.283 46.0671 370.039 54.5314 375.883C67.422 384.785 84.5652 384.317 99.3335 381.572C169.51 368.529 257.027 296.291 304.239 244.135C316.413 230.662 327.842 216.533 338.475 201.812C341.861 197.102 344.963 192.339 348.239 187.563C337.621 174.897 325.57 163.483 313.52 152.225C295.772 135.493 277.193 119.667 257.849 104.806C252.865 101.046 247.929 97.2225 243.041 93.3359C244.158 92.7893 245.23 92.0657 246.277 91.387C253.195 86.9006 260.454 83.0074 267.614 78.9134C270.938 81.5137 275.802 84.5475 279.409 87.1907C289.036 94.3364 298.508 101.691 307.816 109.249C328.592 126.407 344.874 142.973 364.076 161.392C368.507 154.433 372.602 146.184 376.851 138.973C382.969 140.518 389.041 143.173 395.666 144.811C408.892 147.973 422.572 148.776 436.078 147.182C441.312 146.612 446.393 145.595 451.662 145.114C449.218 152.069 446.788 157.133 443.751 163.778C440.517 171.042 437.09 178.219 433.476 185.302C427.909 196.048 421.579 206.813 415.05 216.999C413.855 218.865 412.539 220.981 411.758 223.043C435.619 263.082 464.623 319.29 465.001 366.676C465.181 388.964 459.453 409.855 443.342 426.078C426.832 442.704 403.704 448.831 380.831 448.826C340.908 448.818 300.49 435.667 265.72 416.713C259.106 413.108 248.713 407.416 243.5 402.198C247.392 399.305 252.04 396.638 256.2 394.054C261.372 390.839 266.462 387.495 271.467 384.022C278.146 379.362 284.753 374.782 291.338 369.988C294.845 367.433 302.891 360.702 306.235 359.032C309.621 360.281 313.687 362.217 317.065 363.678C321.878 365.744 326.733 367.71 331.629 369.574C350.165 376.63 381.339 384.699 400.113 376.993C438.286 361.32 417.679 299.132 406.217 272.995C404.206 268.37 402.074 263.799 399.82 259.286C398.15 256.026 395.365 251.07 394.09 247.747L393.958 247.401C391.068 250.6 388.168 254.307 385.329 257.643C378.661 265.518 371.934 273.339 365.145 281.11C357.456 289.852 348.231 299.194 339.952 307.459C295.621 352.161 244.333 389.37 188.084 417.639C164.616 429.283 138.44 439.71 112.764 445.431C86.0457 451.383 55.2925 453.475 31.1309 438.13C15.1739 427.999 6.04866 410.93 2.27977 392.654C-5.82441 353.356 8.94368 309.629 26.6449 274.808C35.323 257.736 45.7794 242.085 56.1537 226.178C52.5135 220.158 48.3219 213.805 44.8739 207.717C24.9264 172.498 5.30933 132.067 1.60704 91.2669C-0.186372 71.505 4.66936 48.5767 17.7324 33.3122C33.2659 15.1605 54.3705 7.16041 77.6837 5.39333Z';
const dotPath =
  'M419.461 0.317664C451.98 -3.04004 481.068 20.6028 484.427 53.1275C487.789 85.6525 464.154 114.745 431.635 118.112C399.11 121.478 370.015 97.8343 366.652 65.3034C363.29 32.7725 386.934 3.67591 419.461 0.317664Z';

export default function App() {
  const openingRef = useRef(null);
  const brandLogoRef = useRef(null);
  const matteRef = useRef(null);
  const logoMaskRef = useRef(null);
  const dotMaskRef = useRef(null);
  const videoRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.set(brandLogoRef.current, {
        x: 0,
        scale: 1,
        transformOrigin: '50% 50%'
      });

      gsap.set(logoMaskRef.current, {
        x: 0,
        scale: 1,
        transformOrigin: '0 0'
      });

      gsap.set(matteRef.current, { opacity: 0 });
      gsap.set(dotMaskRef.current, {
        scale: 1,
        transformOrigin: `${dotCenterX - dotBoundsX}px ${dotCenterY - dotBoundsY}px`
      });

      const setVideoPlayback = (progress) => {
        const video = videoRef.current;

        if (!video) {
          return;
        }

        if (progress <= 0) {
          video.pause();
          video.currentTime = 0;
          return;
        }

        if (progress >= 1) {
          video.pause();
          return;
        }

        video.play().catch(() => {});
      };

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: openingRef.current,
          start: 'top top',
          end: `+=${stageScrollDistance}`,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate(self) {
            setVideoPlayback(self.progress);
          },
          onLeaveBack() {
            setVideoPlayback(0);
          },
          onLeave() {
            setVideoPlayback(1);
          }
        }
      });

      timeline
        .to(
          brandLogoRef.current,
          {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out'
          },
          0
        )
        .to(
          matteRef.current,
          {
            opacity: 1,
            duration: 0.22,
            ease: 'power1.out'
          },
          0
        )
        .to(
          brandLogoRef.current,
          {
            x: finalLogoOffsetX,
            scale: finalLogoScale,
            duration: stageTwoEnd
          },
          0
        )
        .to(
          logoMaskRef.current,
          {
            x: finalLogoOffsetX,
            scale: finalLogoScale,
            duration: stageTwoEnd
          },
          0
        )
        .to(
          dotMaskRef.current,
          {
            scale: finalDotScale,
            duration: stageThreeEnd - stageTwoEnd,
            ease: 'power2.inOut'
          },
          stageTwoEnd
        );
    }, openingRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={openingRef} className="opening" aria-label="Jiaxuan Opening Concept 03">
      <section className="stage" aria-label="Jiaxuan Opening Stages">
        <img
          ref={brandLogoRef}
          className="jiaxuanLogo"
          src="/jiaxuan-logo.svg"
          alt="Jiaxuan"
          width="485"
          height="450"
        />

        <svg
          ref={matteRef}
          className="videoMatte"
          viewBox={`0 0 ${designWidth} ${designHeight}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <mask id="jiaxuanVideoMask" maskUnits="userSpaceOnUse">
              <rect width={designWidth} height={designHeight} fill="#000000" />
              <g transform={`translate(${logoX + logoWidth / 2} ${logoY + logoHeight / 2})`}>
                <g ref={logoMaskRef}>
                  <g transform={`translate(${-logoWidth / 2} ${-logoHeight / 2})`}>
                    <path d={ribbonPath} fill="#FFFFFF" />
                    <path ref={dotMaskRef} d={dotPath} fill="#FFFFFF" />
                  </g>
                </g>
              </g>
            </mask>
          </defs>

          <foreignObject
            width={designWidth}
            height={designHeight}
            mask="url(#jiaxuanVideoMask)"
          >
            <video
              ref={videoRef}
              className="stageVideo"
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src="/video/waabi-hero.mp4" type="video/mp4" />
            </video>
          </foreignObject>
        </svg>
      </section>
    </main>
  );
}
