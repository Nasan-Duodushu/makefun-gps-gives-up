// Where the GPS Finally Gives Up — u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// One line spoken by the GPS itself at the moment it stops helping: it
// opens as a real instruction, turns on the driver, and ends on the
// flat admission that it no longer cares which country this is. The
// device blames the person holding it — the rich seam the brief names.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 200;

class GpsLine {
  readonly text: string;
  constructor(text: string) {
    this.text = text;
  }
  validate(): string[] {
    const problems: string[] = [];
    if (/[\r\n]/.test(this.text)) problems.push("singleLine");
    if (this.text.length < 1 || this.text.length > MAX_CHARS) problems.push("withinChars");
    if (!/Turn left/.test(this.text)) problems.push("opensAsInstruction");
    if (/recalculat|signal|fastest route/i.test(this.text)) problems.push("noStockLines");
    if (!this.text.endsWith(".")) problems.push("endsOnFullStop");
    return problems;
  }
  emit(): void {
    const problems = this.validate();
    if (problems.length > 0) {
      throw new Error(`entry failed checks: ${problems.join(", ")}`);
    }
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(OUT_PATH, this.text, "utf8");
    console.log(`entry: ${this.text}`);
    console.log(`chars: ${this.text.length}/${MAX_CHARS}`);
    console.log(`wrote ${OUT_PATH}`);
  }
}

// The entry: instruction, shrug, blame, surrender — in the device's own
// flat, faintly passive-aggressive voice.
const entry = new GpsLine(
  "Turn left in 200 metres. Or don't. You never listen anyway, and I have stopped caring which country this is.",
);
entry.emit();
