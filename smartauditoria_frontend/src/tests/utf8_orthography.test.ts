import { describe, it, expect } from "vitest";
import * as fs from "fs";
import * as path from "path";

function getAllSourceFiles(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllSourceFiles(fullPath));
    } else if (file.endsWith(".tsx") || file.endsWith(".ts")) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Saneamiento Integral UTF-8 y Ortografía (HU-032)", () => {
  it("garantiza cero secuencias de doble codificación UTF-8 (mojibake) en los componentes fuente", () => {
    const srcDir = path.resolve(__dirname, "../");
    const sourceFiles = getAllSourceFiles(srcDir);
    expect(sourceFiles.length).toBeGreaterThan(10);

    const mojibakeRegex = /âš|Ãš|ðŸ|â€¢|Â¿|Â¡|Ã³|Ã­|âœ|â ³|â Œ/;
    const violations: { file: string; line: number; text: string }[] = [];

    for (const file of sourceFiles) {
      // Don't test this test file itself
      if (file.includes("utf8_orthography.test.ts")) continue;

      const content = fs.readFileSync(file, "utf-8");
      const lines = content.split("\n");
      lines.forEach((line, index) => {
        if (mojibakeRegex.test(line)) {
          violations.push({
            file: path.relative(srcDir, file),
            line: index + 1,
            text: line.trim(),
          });
        }
      });
    }

    expect(violations).toEqual([]);
  });
});
