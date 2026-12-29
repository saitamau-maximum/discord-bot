import { frameTexSvg } from "./frame-tex-svg";

describe("frameTexSvg", () => {
  it("adds 20px on all sides and keeps the formula at double scale", () => {
    const html = frameTexSvg('<svg width="4.5ex" height="2ex"></svg>');
    expect(html).toContain("padding: 20px");
    expect(html).toContain('id="tex-frame"');
    expect(html).toContain('<svg width="9ex" height="4ex"></svg></div>');
  });

  it("lets wide expressions determine the frame width", () => {
    const html = frameTexSvg('<svg width="700ex" height="1.25ex"></svg>');
    expect(html).toContain('width="1400ex" height="2.5ex"');
    expect(html).toContain("display: inline-grid");
  });
});
