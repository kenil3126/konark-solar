import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Hero({
  title,
  subtitle,
  slideSubtitles,
  ctaLabel,
  ctaTo,
  watermark,
  backgroundImage,
  backgroundImages,
  greenTint = true,
  fullScreen = true,
  contentBox = false,
  titleSize = "text-4xl sm:text-5xl lg:text-6xl",
  titleWeight = "font-medium",
  subtitleSize = "text-lg",
  subtitleClass = "",
  subtitleMaxWidth = "max-w-xl",
  belowNavbarBackgroundIndex = null,
}) {
  const words = String(title).split(" ");
  const gallery = backgroundImages?.length
    ? backgroundImages
    : backgroundImage
      ? [backgroundImage]
      : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (gallery.length < 2) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((index) => (index + 1) % gallery.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [gallery.length]);

  const activeBackground = gallery[activeIndex];
  const startBackgroundBelowNavbar =
    belowNavbarBackgroundIndex !== null && activeIndex === belowNavbarBackgroundIndex;

  return (
    <section
      className={`relative ${fullScreen ? "min-h-screen" : "min-h-[92vh]"} flex ${
        contentBox ? "items-center" : "items-end"
      } overflow-hidden bg-forest text-white ${contentBox ? "px-12 py-12" : ""}`}
      style={
        activeBackground && !contentBox && !startBackgroundBelowNavbar
          ? {
              backgroundImage: `${greenTint ? "linear-gradient(rgba(24,92,61,0.18), rgba(24,92,61,0.18)), linear-gradient(90deg, rgba(7,56,43,0.78) 0%, rgba(7,56,43,0.42) 46%, rgba(7,56,43,0.08) 100%)" : "linear-gradient(90deg, rgba(7,56,43,0.92) 0%, rgba(7,56,43,0.64) 46%, rgba(7,56,43,0.1) 100%)"}, url(${activeBackground})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {activeBackground && startBackgroundBelowNavbar && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-20 bottom-0 z-0"
          style={{
            backgroundImage: `${greenTint ? "linear-gradient(rgba(24,92,61,0.18), rgba(24,92,61,0.18)), linear-gradient(90deg, rgba(7,56,43,0.78) 0%, rgba(7,56,43,0.42) 46%, rgba(7,56,43,0.08) 100%)" : "linear-gradient(90deg, rgba(7,56,43,0.92) 0%, rgba(7,56,43,0.64) 46%, rgba(7,56,43,0.1) 100%)"}, url(${activeBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {watermark && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-[-4%] z-0 w-[62%] pointer-events-none"
          style={{
            backgroundImage: `url(${watermark})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center right",
            backgroundSize: "contain",
          }}
        />
      )}

      <div className={`relative z-10 mx-auto max-w-7xl w-full ${contentBox ? "" : "px-5 lg:px-8"}`}>
        <div
          className={
            contentBox
            ? "mx-auto min-h-[520px] w-full max-w-6xl rounded-lg border border-white/20 p-8 shadow-2xl sm:p-10 lg:p-14 flex flex-col justify-end"
              : "max-w-4xl pt-40 pb-20 lg:pb-24"
          }
          style={
            contentBox && activeBackground
              ? {
                  backgroundImage: `linear-gradient(90deg, rgba(7,56,43,0.92) 0%, rgba(7,56,43,0.66) 48%, rgba(7,56,43,0.12) 100%), url(${activeBackground})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          <h1
            aria-label={title}
            className={`font-display ${titleSize} ${titleWeight} leading-[1.08] mb-7 tracking-[-0.02em]`}
          >
            {words.map((w, i) => (
              <span key={i} className="whitespace-pre">
                <span className="inline-block overflow-hidden align-bottom pb-1">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className={`${subtitleSize} ${subtitleClass || "text-white/80"} ${subtitleMaxWidth} leading-relaxed mb-10`}
            >
              {slideSubtitles?.[activeIndex] || subtitle}
            </motion.p>
          )}

          {ctaLabel && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.8 }}>
              <Link
                to={ctaTo || "/contact"}
                className="group inline-flex items-center gap-3 rounded-sm bg-sun text-forest font-semibold pl-7 pr-3 py-3 hover:bg-white"
              >
                {ctaLabel}
                <span className="grid h-9 w-9 place-items-center rounded-sm bg-forest text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
