import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { HeroExperience } from "@/components/HeroExperience";
import { InteriorExperience } from "@/components/InteriorExperience";
import { VideoExperienceTabs } from "@/components/VideoExperienceTabs";
import { exteriorVideos, heroVideo, interiorVideo } from "@/content/videos";

function installMotionPreference(initiallyReduced: boolean) {
  let matches = initiallyReduced;
  const listeners = new Set<() => void>();
  const mediaQuery = {
    get matches() {
      return matches;
    },
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addListener: (listener: () => void) => {
      listeners.add(listener);
    },
    removeListener: (listener: () => void) => {
      listeners.delete(listener);
    },
    addEventListener: (_event: string, listener: () => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_event: string, listener: () => void) => {
      listeners.delete(listener);
    },
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;

  vi.spyOn(window, "matchMedia").mockReturnValue(mediaQuery);

  return {
    setReducedMotion(value: boolean) {
      matches = value;
      listeners.forEach((listener) => listener());
    },
  };
}

function activeVideoSource(container: HTMLElement) {
  const videos = container.querySelectorAll("video");
  expect(videos).toHaveLength(1);
  return {
    video: videos[0],
    source: videos[0].querySelector("source"),
  };
}

describe("exterior video tabs", () => {
  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      callback(0);
      return 1;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("provides exactly three accessible tabs and mounts only the selected video", async () => {
    const user = userEvent.setup();
    const { container } = render(<VideoExperienceTabs />);
    const tabList = screen.getByRole("tablist", {
      name: "اختر طريقة عرض المشروع الخارجي",
    });
    const tabs = within(tabList).getAllByRole("tab");

    expect(tabs).toHaveLength(3);
    expect(tabs.map((tab) => tab.textContent?.replace(/[٠١٢٣]/g, "").trim())).toEqual(
      exteriorVideos.map((video) => video.label),
    );

    for (let index = 0; index < exteriorVideos.length; index += 1) {
      const expected = exteriorVideos[index];
      const { video, source } = activeVideoSource(container);

      expect(tabs[index]).toHaveAttribute("aria-selected", "true");
      expect(tabs[index]).toHaveAttribute("tabindex", "0");
      expect(source).toHaveAttribute("src", expected.src);
      expect(video).toHaveAttribute("poster", expected.poster);
      expect(video).toHaveAttribute("preload", "none");
      expect(video).not.toHaveAttribute("autoplay");

      if (index < exteriorVideos.length - 1) {
        await user.click(tabs[index + 1]);
      }
    }
  });

  it("pauses the previous video when switching tabs", async () => {
    const user = userEvent.setup();
    const pauseSpy = vi.spyOn(HTMLMediaElement.prototype, "pause");
    render(<VideoExperienceTabs />);

    await user.click(
      screen.getByRole("tab", { name: /العرض الليلي/ }),
    );

    expect(pauseSpy).toHaveBeenCalled();
    expect(
      screen.getByRole("tab", { name: /العرض الليلي/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("supports RTL-aware arrow, Home, and End keyboard navigation", () => {
    render(<VideoExperienceTabs />);
    const dayTab = screen.getByRole("tab", { name: /العرض النهاري/ });

    fireEvent.keyDown(dayTab, { key: "ArrowLeft" });
    expect(
      screen.getByRole("tab", { name: /العرض الليلي/ }),
    ).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(
      screen.getByRole("tab", { name: /العرض الليلي/ }),
      { key: "End" },
    );
    expect(
      screen.getByRole("tab", { name: /التجول داخل المشروع/ }),
    ).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(
      screen.getByRole("tab", { name: /التجول داخل المشروع/ }),
      { key: "Home" },
    );
    expect(dayTab).toHaveAttribute("aria-selected", "true");
  });
});

describe("interior and hero media performance", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: undefined,
    });
  });

  it("uses only the optimized interior source with interaction-only loading", () => {
    const { container } = render(<InteriorExperience />);
    const video = container.querySelector("video");

    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("poster", interiorVideo.poster);
    expect(video).toHaveAttribute("preload", "none");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video?.querySelector("source")).toHaveAttribute(
      "src",
      interiorVideo.src,
    );
  });

  it("mounts the lightweight hero loop only when motion and data preferences allow it", async () => {
    installMotionPreference(false);
    const { container } = render(<HeroExperience />);

    await waitFor(() => {
      expect(container.querySelector("video")).toBeInTheDocument();
    });

    const video = container.querySelector("video");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("poster", heroVideo.poster);
    expect(video?.querySelector("source")).toHaveAttribute(
      "src",
      heroVideo.src,
    );
  });

  it("keeps the poster fallback and does not mount hero video for reduced motion", () => {
    const preference = installMotionPreference(true);
    const { container } = render(<HeroExperience />);

    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(container.querySelector(".hero-media")).toHaveStyle({
      backgroundImage: `url(${heroVideo.poster})`,
    });

    act(() => preference.setReducedMotion(false));
    expect(container.querySelector("video")).toBeInTheDocument();
  });

  it("does not mount hero video when Save-Data is enabled", () => {
    installMotionPreference(false);
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true },
    });

    const { container } = render(<HeroExperience />);
    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(container.querySelector(".hero-media")).toHaveStyle({
      backgroundImage: `url(${heroVideo.poster})`,
    });
  });
});
