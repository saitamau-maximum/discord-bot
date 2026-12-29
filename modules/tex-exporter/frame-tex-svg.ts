import { HEIGHT_ATTR_REGEX, WIDTH_ATTR_REGEX } from "./constants";

export function frameTexSvg(svg: string): string {
  const scale = 2;
  const scaled = svg
    .replace(WIDTH_ATTR_REGEX, (_, width) => `width="${width * scale}ex"`)
    .replace(HEIGHT_ATTR_REGEX, (_, height) => `height="${height * scale}ex"`);

  // Capture the frame instead of clipping the screenshot to the formula itself.
  return `<div id="tex-frame" style="display: inline-grid; padding: 20px; background: white">${scaled}</div>`;
}
