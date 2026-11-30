import React, { useRef, useEffect, useState } from "react";
import heroDesktopVideo from "../../assets/hero-eye-optical.mp4";
import heroMobileVideo from "../../assets/hero-eye-optical-mobile.mp4";

const MOBILE_MEDIA_QUERY = "(max-width: 767.98px)";

/**
 * HeroBackgroundAnimation Component
 * Ultra-Realistic Cinematic Website Hero Background Video for Eye Care & Optical.
 * Uses a dedicated vertical AI glasses animation on mobile and widescreen animation on desktop.
 */
const HeroBackgroundAnimation = () => {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleMediaChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMediaChange);
      return () => mediaQuery.removeEventListener("change", handleMediaChange);
    }
    mediaQuery.addListener(handleMediaChange);
    return () => mediaQuery.removeListener(handleMediaChange);
  }, []);

  const activeVideo = isMobile ? heroMobileVideo : heroDesktopVideo;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Direct DOM property enforcement for mobile devices
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1.0;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("x5-playsinline", "true");
    video.setAttribute("muted", "");

    if (activeVideo) {
      video.src = activeVideo;
      video.load();
    }

    const startPlayback = () => {
      if (!video) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Video waiting for mobile tap/interaction:", err?.message || err);
        });
      }
    };

    // 1. Initial attempt
    startPlayback();

    // 2. Play on loaded metadata and canplay
    video.addEventListener("loadedmetadata", startPlayback);
    video.addEventListener("canplay", startPlayback);

    // 3. User interaction listener for mobile, tablet & desktop (Touch, Tap, Click, Pointer)
    const onUserInteraction = () => {
      if (videoRef.current && videoRef.current.paused) {
        videoRef.current.muted = true;
        startPlayback();
      }
    };

    ["touchstart", "touchend", "pointerdown", "click"].forEach((evt) => {
      document.addEventListener(evt, onUserInteraction, { passive: true });
      window.addEventListener(evt, onUserInteraction, { passive: true });
    });

    // 4. Auto resume when returning from another tab/app
    const onVisibilityChange = () => {
      if (!document.hidden && videoRef.current && videoRef.current.paused) {
        startPlayback();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // 5. Periodic check during first 5 seconds to catch video when network buffers
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (videoRef.current && (!videoRef.current.paused || attempts > 10)) {
        clearInterval(interval);
      } else {
        startPlayback();
      }
    }, 500);

    return () => {
      clearInterval(interval);
      video.removeEventListener("loadedmetadata", startPlayback);
      video.removeEventListener("canplay", startPlayback);
      ["touchstart", "touchend", "pointerdown", "click"].forEach((evt) => {
        document.removeEventListener(evt, onUserInteraction);
        window.removeEventListener(evt, onUserInteraction);
      });
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [activeVideo]);

  return (
    <div className="hero-innovative-bg" aria-hidden="true">
      {/* Cinematic Ultra-Realistic Optical Video (Responsive Desktop/Mobile) */}
      <video
        key={isMobile ? "mobile-hero-video" : "desktop-hero-video"}
        ref={videoRef}
        className="hero-cinematic-video"
        src={activeVideo}
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        x5-playsinline="true"
        preload="auto"
      >
        <source src={activeVideo} type="video/mp4" />
        <source
          src={isMobile ? "/videos/hero-eye-optical-mobile.mp4" : "/videos/hero-eye-optical.mp4"}
          type="video/mp4"
        />
        <source src="/videos/Optical_lens_rotating_before_eye_3fc6a9a2.mp4" type="video/mp4" />
      </video>

      {/* Dark Readability Gradient Overlay */}
      <div className="hero-video-gradient-overlay" />
    </div>
  );
};

export default HeroBackgroundAnimation;
