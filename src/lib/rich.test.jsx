import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { RichText, RichTextBlock } from "./rich";

test("Home rich text cannot emit executable stored markup during server rendering", () => {
  const html = '<p>Benvenuti</p><img src=x onerror="alert(1)"><script>alert(2)</script>';
  const output = renderToString(<RichTextBlock html={html} />);
  expect(output).toContain("Benvenuti");
  expect(output).not.toContain("<img");
  expect(output).not.toContain("<script");
  expect(output).not.toContain("onerror=");
});

test("Encoded executable tags stay escaped on initial render", () => {
  const output = renderToString(<RichText html={"<p>&lt;img src=x onerror=alert(1)&gt;</p>"} />);
  expect(output).toContain("&lt;img");
  expect(output).not.toContain("<img");
});