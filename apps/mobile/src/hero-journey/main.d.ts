export type HeroNavigateAction =
  | {
      type: "itinerary";
      dest: string;
      destName: string;
      itemName: string;
    }
  | {
      type: "tours";
      dest: string;
      query: string;
      province: string;
    };

export interface InitHeroJourneyOptions {
  root: HTMLElement;
  scroller?: HTMLElement | null;
  content?: HTMLElement | null;
  onFinish?: () => void;
  onHeroActiveChange?: (active: boolean) => void;
  onNavigate?: (action: HeroNavigateAction) => void;
}

export interface HeroJourneyController {
  destroy: () => void;
  scrollToSection: (targetId: string) => void;
  selectLandmark: (index: number) => void;
  selectDish: (index: number) => void;
  dismissSelection: () => void;
}

export function initHeroJourney(
  options: InitHeroJourneyOptions,
): HeroJourneyController;
