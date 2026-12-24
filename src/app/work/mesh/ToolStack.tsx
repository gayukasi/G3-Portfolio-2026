import { BrandLogo, type LogoName } from "./ProcessFlow";

const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;

const TOOL: Partial<Record<LogoName, { label: string; href: string }>> = {
  figma: { label: "Figma MCP", href: "https://developers.figma.com/docs/figma-mcp-server/" },
  figjam: { label: "FigJam", href: "https://www.figma.com/figjam/" },
  claude: { label: "Claude Code", href: "https://claude.com/product/claude-code" },
  git: { label: "Git", href: "https://git-scm.com/" },
  atlassian: { label: "Atlassian MCP", href: "https://www.atlassian.com/platform/mcp" },
};

/* Overlapping tool icons. Hover or focus shows the name instantly; click opens the tool's site. */
export default function ToolStack({ tools, className = "" }: { tools: LogoName[]; className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      {tools.map((t, i) => {
        const tool = TOOL[t];
        if (!tool) return null;
        return (
          <a
            key={t}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${tool.label} (opens in a new tab)`}
            className="group/tool relative z-[var(--z)] flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:z-30 focus-visible:z-30"
            style={{ marginLeft: i === 0 ? 0 : -8, ["--z" as string]: 10 - i }}
          >
            <BrandLogo name={t} h={18} />
            {/* pb-2 bridges the gap so the label itself stays hoverable; first icon aligns left so the rail can't clip it */}
            <span
              aria-hidden
              className={`pointer-events-none invisible absolute bottom-full pb-2 group-hover/tool:pointer-events-auto group-hover/tool:visible group-focus-visible/tool:visible ${i === 0 ? "-left-px" : "left-1/2 -translate-x-1/2"}`}
            >
              <span
                style={grotesk}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#16181d] px-3 py-2 text-[14px] font-semibold leading-none text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)]"
              >
                {tool.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
