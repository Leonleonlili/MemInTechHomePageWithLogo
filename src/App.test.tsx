import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderWithRouter(initialEntry = "/") {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
    >
      <App />
    </MemoryRouter>,
  );
}

describe("MemInTech homepage app", () => {
  it("renders Chinese by default and switches to English", async () => {
    const user = userEvent.setup();
    renderWithRouter();

    expect(
      screen.getByRole("heading", { name: /未来存算一体的核心引领者/ }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Switch to English/i }));

    expect(
      screen.getByRole("heading", { name: /Future Compute-in-Memory/i }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });

  it("renders the approved desktop navigation labels", () => {
    renderWithRouter();
    const nav = screen.getByRole("navigation", { name: "主导航" });

    for (const label of [
      "首页",
      "核心技术",
      "核心产品",
      "应用领域",
      "新闻中心",
      "下载中心",
      "关于我们",
      "加入我们",
    ]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("uses the official logo assets in the header and footer brand links", async () => {
    const user = userEvent.setup();
    renderWithRouter();

    const zhLogos = screen.getAllByRole("img", { name: "MemInTech 梦忆科技 logo" });
    expect(zhLogos).toHaveLength(2);
    for (const logo of zhLogos) {
      expect(logo).toHaveAttribute("src", "/assets/memintech-logo-zh.png");
    }

    await user.click(screen.getByRole("button", { name: /Switch to English/i }));

    const enLogos = screen.getAllByRole("img", { name: "MemInTech logo" });
    expect(enLogos).toHaveLength(2);
    for (const logo of enLogos) {
      expect(logo).toHaveAttribute("src", "/assets/memintech-logo-en.png");
    }
  });

  it("links desktop navigation to independent route paths", () => {
    renderWithRouter();
    const nav = screen.getByRole("navigation", { name: "主导航" });

    expect(within(nav).getByRole("link", { name: "首页" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "核心技术" })).toHaveAttribute(
      "href",
      "/technology",
    );
    expect(within(nav).getByRole("link", { name: "核心产品" })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(within(nav).getByRole("link", { name: "应用领域" })).toHaveAttribute(
      "href",
      "/applications",
    );
    expect(within(nav).getByRole("link", { name: "新闻中心" })).toHaveAttribute("href", "/news");
    expect(within(nav).getByRole("link", { name: "下载中心" })).toHaveAttribute(
      "href",
      "/downloads",
    );
    expect(within(nav).getByRole("link", { name: "关于我们" })).toHaveAttribute("href", "/about");
    expect(within(nav).getByRole("link", { name: "加入我们" })).toHaveAttribute("href", "/careers");
  });

  it("renders an independent technology page for the technology route", () => {
    renderWithRouter("/technology");

    expect(
      screen.getByRole("heading", { name: "以架构创新突破智能计算能效边界" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "围绕存算一体芯片构建产品平台" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "公司动态与技术观察" })).not.toBeInTheDocument();
  });

  it("uses detail page wrappers for independent route styling", () => {
    const { container } = renderWithRouter("/technology");

    expect(container.querySelector(".detail-page")).not.toBeNull();
    expect(container.querySelector(".page-hero")).not.toBeNull();
  });

  it("opens and closes mobile navigation", () => {
    const { container } = renderWithRouter();

    const button = container.querySelector(".mobile-menu-button") as HTMLButtonElement;
    expect(button).not.toBeNull();
    expect(button).toHaveAttribute("aria-label", "打开导航菜单");
    fireEvent.click(button);
    expect(screen.getByRole("navigation", { name: "移动导航" })).toBeInTheDocument();

    expect(button).toHaveAttribute("aria-label", "关闭导航菜单");
    fireEvent.click(button);
    expect(screen.queryByRole("navigation", { name: "移动导航" })).not.toBeInTheDocument();
  });

  it("renders hero calls to action and the chip visual", () => {
    const { container } = renderWithRouter();

    expect(screen.getByRole("link", { name: "探索核心技术" })).toHaveAttribute(
      "href",
      "/technology",
    );
    expect(screen.getByRole("link", { name: "商务合作请联系团队" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(
      screen.getByRole("img", { name: "compute-in-memory chip architecture visual" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".chip-visual img")).toHaveAttribute(
      "src",
      "/assets/hero-chip-lattice-blue.png",
    );
    expect(
      Array.from(container.querySelectorAll(".hero-title-line")).map((line) => line.textContent),
    ).toEqual(["梦忆科技 MemInTech", "未来存算一体的", "核心引领者"]);
  });

  it("renders core technology, products, and applications", () => {
    const { container } = renderWithRouter();

    expect(
      screen.getByRole("heading", { name: "以架构创新突破智能计算能效边界" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "围绕存算一体芯片构建产品平台" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "面向高价值智能场景的计算底座" })).toBeInTheDocument();

    const technology = container.querySelector("#technology-preview");
    const products = container.querySelector("#products-preview");
    const applications = container.querySelector("#applications-preview");

    expect(technology).not.toBeNull();
    expect(products).not.toBeNull();
    expect(applications).not.toBeNull();

    expect(within(technology as HTMLElement).getByText("存算一体架构")).toBeInTheDocument();
    expect(within(technology as HTMLElement).getByText("能效优化")).toBeInTheDocument();
    expect(within(technology as HTMLElement).getByText("软硬协同")).toBeInTheDocument();

    expect(within(products as HTMLElement).getByText("存算一体 AI 芯片")).toBeInTheDocument();
    expect(within(products as HTMLElement).getByText("开发板与模组")).toBeInTheDocument();
    expect(within(products as HTMLElement).getByText("软件工具链")).toBeInTheDocument();

    expect(within(applications as HTMLElement).getByText("智能安防")).toBeInTheDocument();
    expect(within(applications as HTMLElement).getByText("边缘 AI")).toBeInTheDocument();
    expect(within(applications as HTMLElement).getByText("具身智能")).toBeInTheDocument();
  });

  it("renders news, downloads, about, careers, and footer sections", () => {
    renderWithRouter();

    expect(screen.getByRole("heading", { name: "公司动态与技术观察" })).toBeInTheDocument();
    expect(screen.getAllByText("2026.05")).toHaveLength(3);

    expect(screen.getByRole("heading", { name: "资料中心" })).toBeInTheDocument();
    expect(screen.getAllByText("即将开放")).toHaveLength(3);

    expect(screen.getByRole("heading", { name: "面向未来智能计算基础设施" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "与我们一起探索未来计算架构" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "战略合作" })).toBeInTheDocument();
    expect(screen.getByText(/Copyright © 2026 MemInTech/)).toBeInTheDocument();
  });

  it("uses stable layout wrappers for the cinematic homepage", () => {
    const { container } = renderWithRouter();

    expect(container.querySelector(".site-header")).toBeInTheDocument();
    expect(container.querySelector(".hero-section")).toBeInTheDocument();
    expect(container.querySelector(".chip-visual")).toBeInTheDocument();
    expect(container.querySelectorAll(".content-section").length).toBeGreaterThanOrEqual(7);
    expect(container.querySelectorAll(".info-card").length).toBeGreaterThanOrEqual(9);
  });
});
