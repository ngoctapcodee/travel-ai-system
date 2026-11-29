import "@/hero-journey/style.css";
import {
  type PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { router, useFocusEffect, usePathname, type Href } from "expo-router";
import {
  registerHomepageScrollHandler,
  setHeroOverlayActive,
} from "@/hero-journey/hero-nav-state";
import {
  initHeroJourney,
  type HeroNavigateAction,
} from "@/hero-journey/main";

export function HomepageHeroShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [isFocused, setIsFocused] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, []),
  );
  const isHomeActive = isFocused && pathname === "/";
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const heroRootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isHomeActive || !heroRootRef.current || !scrollerRef.current) {
      setHeroOverlayActive(false);
      registerHomepageScrollHandler(null);
      return;
    }

    const handleNavigate = (action: HeroNavigateAction) => {
      if (action.type === "itinerary") {
        router.push({
          pathname: "/ai-chat",
          params: {
            dest: action.dest,
            prompt: `Lập lịch trình khám phá ${action.destName} kết hợp tham quan ${action.itemName} và thưởng thức ẩm thực bản địa.`,
          },
        } as unknown as Href);
      } else if (action.type === "tours") {
        router.push({
          pathname: "/booking/tours",
          params: {
            dest: action.dest,
            q: action.query,
          },
        } as unknown as Href);
      }
    };

    const controller = initHeroJourney({
      root: heroRootRef.current,
      scroller: scrollerRef.current,
      content: contentRef.current,
      onHeroActiveChange: (active) => setHeroOverlayActive(active),
      onNavigate: handleNavigate,
    });

    registerHomepageScrollHandler((targetId) =>
      controller.scrollToSection(targetId),
    );

    return () => {
      registerHomepageScrollHandler(null);
      controller.destroy();
    };
  }, [isHomeActive]);

  return (
    <div
      ref={scrollerRef}
      className="hj-page-scroller"
      data-hj-scroller="true"
    >
      <div ref={contentRef} className="hj-page-content">
        <div ref={heroRootRef} data-hj-hero="true" />
        <div id="hj-main-content">{children}</div>
      </div>
    </div>
  );
}
