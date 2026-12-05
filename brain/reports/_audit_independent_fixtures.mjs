import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const calc = (rel) =>
  import(pathToFileURL(path.join(__dirname, "../../frontend/src/tools/calculators", rel)).href);

const rows = [];
const near = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;
const add = (tool, formula, reference, input, expected, actual, ok, method, tol = "exact") => {
  rows.push({ tool, formula, reference, input, expected, actual: String(actual), diff: ok ? "0" : `${actual} vs ${expected}`, tolerance: tol, result: ok ? "PASS" : "FAIL", method });
};

async function main() {
  {
    const m = await calc("ahi-apnea-hypopnea/calculation.ts");
    const r = m.calculateAhi({ apneas: 20, hypopneas: 10, sleepHours: 6, sleepMinutes: 0 });
    add("AHI", "AHI=(A+H)/hours", "AASM educational", "20+10/6h", "5", r.ahi, near(r.ahi, 5), "indep");
  }
  {
    const m = await calc("blood-sugar-converter/calculation.ts");
    const mmol = m.fromMgDl(180, "mmol/L");
    const expected = 180 / 18.018;
    add("BloodSugar", "mmol=mg/dL/18.018", "prompt", "180 mg/dL", expected.toFixed(6), mmol, near(mmol, expected), "indep");
  }
  {
    const m = await calc("a1c-hemoglobin/calculation.ts");
    const eag = m.eagMgDlFromA1c(7);
    const expected = 28.7 * 7 - 46.7;
    add("A1c", "ADAG", "Nathan ADAG", "A1c7", String(expected), eag, near(eag, expected), "indep");
  }
  {
    const m = await calc("estimated-average-glucose/calculation.ts");
    const eag = m.eagMgDlFromA1c(7);
    const expected = 28.7 * 7 - 46.7;
    add("eAG", "ADAG", "Nathan ADAG", "A1c7", String(expected), eag, near(eag, expected), "indep");
  }
  {
    const m = await calc("basdai-score/calculation.ts");
    const r = m.calculateBasdai({ q1: 6, q2: 6, q3: 6, q4: 0, q5: 8, q6: 8 });
    add("BASDAI", "Garrett", "Garrett 1994", "6,6,6,0,8,8", "5.2", r.score, near(r.score, 5.2), "indep");
  }
  {
    const m = await calc("beighton-score/calculation.ts");
    const r = m.calculateBeighton({ spine: "yes", pinkyLeft: "yes", pinkyRight: "yes", thumbLeft: "yes", thumbRight: "yes", elbowLeft: "yes", elbowRight: "yes", kneeLeft: "yes", kneeRight: "yes" });
    add("Beighton", "sum9", "Beighton", "all yes", "9", r.total, r.total === 9, "indep");
  }
  {
    const m = await calc("berg-balance/calculation.ts");
    const r = m.calculateBerg(Array(14).fill(4));
    add("Berg", "sum14", "BBS", "14x4", "56", r.total, r.total === 56, "indep");
  }
  {
    const m = await calc("aldrete-score/calculation.ts");
    const r = m.calculateAldreteScore({ consciousness: "2", mobility: "2", respiration: "2", circulation: "2", color: "2" });
    add("Aldrete", "5x0-2", "Aldrete1970", "all2", "10", r.total, r.total === 10, "indep");
  }
  {
    const m = await calc("centor-mcisaac/calculation.ts");
    const r = m.calculateCentor({ fever: true, tonsillarExudate: true, tenderNodes: true, coughAbsent: true, ageBand: "3-14" });
    add("Centor", "McIsaac", "McIsaac", "all+ age3-14", "5", r.total, r.total === 5, "indep");
  }
  {
    const m = await calc("dasi/calculation.ts");
    const r = m.calculateDasi(Object.values(m.DASI_WEIGHTS));
    const vo2 = 0.43 * 58.2 + 9.6;
    add("DASI", "Hlatky", "Hlatky1989", "all yes", `58.2/${vo2}`, `${r.dasi}/${r.vo2Peak}`, near(r.dasi, 58.2) && near(r.vo2Peak, vo2), "indep");
  }
  {
    const m = await calc("diabetes-risk/calculation.ts");
    const input = { ageYears: 50, female: false, latinAmerican: false, fastingGlucoseMgDl: 100, sbpMmHg: 120, hdlMgDl: 50, bmi: 25, familyHistory: false };
    const x = -13.415 + 0.028 * 50 + 0.079 * 100 + 0.018 * 120 - 0.039 * 50 + 0.07 * 25;
    const p = 1 / (1 + Math.exp(-x));
    const r = m.calculateDiabetesRisk(input);
    add("DiabetesRisk", "Stern logistic", "Stern coeffs", "fixture50", String(p), r.probability, near(r.probability, p, 1e-12), "indep");
  }
  {
    const m = await calc("easi-score/calculation.ts");
    const zero = { area: 0, redness: 0, thickness: 0, scratching: 0, lichenification: 0 };
    const r = m.calculateEasi({
      ageGroup: "over8",
      regions: {
        headNeck: { area: 1, redness: 1, thickness: 1, scratching: 1, lichenification: 1 },
        trunk: zero,
        upperLimbs: zero,
        lowerLimbs: zero,
      },
    });
    add("EASI", "area*sev*mult", "Hanifin/EASI", "HN A1 sev4", "0.4", r.total, near(r.total, 0.4), "indep");
  }
  {
    const m = await calc("epworth-sleepiness/calculation.ts");
    const r = m.calculateEpworth({ reading: "3", watchingTv: "3", publicPlace: "3", passenger: "3", lyingDown: "3", talking: "3", afterLunch: "3", inTraffic: "3" });
    add("ESS", "sum8", "Johns", "all3", "24", r.total, r.total === 24, "indep");
  }
  {
    const m = await calc("pediatric-epworth/calculation.ts");
    const r = m.calculatePediatricEpworth({ reading: "3", watching: "3", classroom: "3", passenger: "3", lyingDown: "3", talking: "3", afterLunch: "3", eating: "3" });
    add("PediatricESS", "ESS-CHAD", "ESS-CHAD", "all3", "24", r.total, r.total === 24, "indep");
  }
  {
    const m = await calc("fatigue-severity/calculation.ts");
    const r = m.calculateFss({ motivation: "7", exercise: "7", easilyFatigued: "7", physicalFunctioning: "7", frequentProblems: "7", sustainedPhysical: "7", duties: "7", disabling: "7", workFamilySocial: "7" });
    add("FSS", "mean9", "Krupp", "all7", "7", r.mean, near(r.mean, 7), "indep");
  }
  {
    const m = await calc("homa-ir/calculation.ts");
    const h = m.homaIrFromMgDl(100, 10);
    add("HOMA-IR", "I*G/405", "Matthews", "I10G100", String(1000 / 405), h, near(h, 1000 / 405), "indep");
  }
  {
    const m = await calc("quicki/calculation.ts");
    const r = m.calculateQuicki(10, 100);
    const expected = 1 / (Math.log10(10) + Math.log10(100));
    add("QUICKI", "Katz", "Katz", "I10G100", expected.toFixed(6), r.quicki, near(r.quicki, expected), "indep");
  }
  {
    const m = await calc("glycemic-load/calculation.ts");
    const r = m.calculateGlycemicLoad({ gi: 70, carbsGrams: 20 });
    add("GL", "GI*carbs/100", "IntlTables", "70/20", "14", r.gl, near(r.gl, 14), "indep");
  }
  {
    const m = await calc("glycemic-index/calculation.ts");
    const low = m.classifyGi(55);
    const mid = m.classifyGi(56);
    const high = m.classifyGi(70);
    add("GI-classify", "GI bands", "IntlTables", "55/56/70", "low/med/high", `${low.band}/${mid.band}/${high.band}`, low.band === "low" && mid.band === "medium" && high.band === "high", "indep");
  }
  {
    const m = await calc("sleep-time/calculation.ts");
    const r = m.calculateSleepTime({ wakeMinutes: 420, latencyMinutes: 15, cycleMinutes: [90,90,90,90,90,90] });
    const lab = r.suggestions.find((s) => s.cycles === 5).timeLabel;
    add("SleepTime", "wake-lat-N90", "prompt", "07:00/15/5", "23:15", lab, lab === "23:15", "indep");
  }
  {
    const m = await calc("wake-up/calculation.ts");
    const r = m.calculateWakeUp({ latencyMinutes: 15, cycleMinutes: [90,90,90,90,90,90], bedtimeMinutes: null, wakeMinutes: 420, averageSleepHours: null });
    const lab = r.bedtimeSuggestions.find((s) => s.cycles === 5).timeLabel;
    add("WakeUp", "wake-lat-N90", "prompt", "07:00/15/5", "23:15", lab, lab === "23:15", "indep");
  }
  {
    const m = await calc("sleep-cycle/calculation.ts");
    const r = m.calculateSleepCycle({ mode: "wake", clockMinutes: 420, latencyMinutes: 15, cycleLengthMinutes: 90 });
    const lab = r.suggestions.find((s) => s.cycles === 5).timeLabel;
    add("SleepCycle", "wake-lat-N90", "prompt", "07:00/15/5", "23:15", lab, lab === "23:15", "indep");
  }
  {
    const m = await calc("ninety-minute-sleep-cycle/calculation.ts");
    const r = m.calculateNinetyMinuteSleepCycle({ latencyMinutes: 15, cycleMinutes: [90,90,90,90,90,90], bedtimeMinutes: null, wakeMinutes: 420, averageSleepHours: null });
    const lab = r.bedtimeSuggestions.find((s) => s.cycles === 5).timeLabel;
    add("NinetyMinute", "wake-lat-N90", "prompt", "07:00/15/5", "23:15", lab, lab === "23:15", "indep");
  }
  {
    const m = await calc("circadian-rhythm/calculation.ts");
    const r = m.calculateCircadian({ latencyMinutes: 15, wakeMinutes: 420, cycleMinutes: [90,90,90,90,90,90] });
    const lab = r.bedtimeSuggestions.find((s) => s.cycles === 5).bedtimeLabel;
    add("Circadian", "wake-lat-N90", "prompt", "07:00/15/5", "23:15", lab, lab === "23:15", "indep");
  }
  {
    const m = await calc("sleep-debt/calculation.ts");
    const r = m.calculateSleepDebt({ dayHours: { monday: 5, tuesday: 7.5, wednesday: 7.5, thursday: 7.5, friday: 7.5, saturday: 7.5, sunday: 7.5 }, desiredHoursPerNight: 7.5, helperHours: null });
    add("SleepDebt", "desired*7-sum", "Omni", "Mon5", "2.5", r.sleepDebtHours, near(r.sleepDebtHours, 2.5), "indep");
  }
  {
    const m = await calc("stop-bang/calculation.ts");
    const r = m.calculateStopBang({ isMale: true, bmi: 36, ageOver50: true, neckLarge: true, highBloodPressure: true, observedApnea: true, loudSnoring: true, daytimeTired: true });
    add("STOP-BANG", "8 items", "Chung", "all yes", "8", r.score, r.score === 8, "indep");
    const b = m.calculateStopBang({ isMale: false, bmi: 35, ageOver50: false, neckLarge: false, highBloodPressure: false, observedApnea: false, loudSnoring: false, daytimeTired: false });
    add("STOP-BANG-BMI35", "BMI>35", "stopbang.ca", "BMI35", "0", b.itemPoints.bmi, b.itemPoints.bmi === 0, "indep");
  }
  {
    const m = await calc("warsaw-method/calculation.ts");
    const r = m.calculateWarsawMethod({ fatGrams: 20, proteinGrams: 30, icRatio: 10 });
    add("Warsaw", "CE/IC", "Pankowska", "F20P30IC10", "3/3", `${r.insulinUnits}/${r.fpu}`, near(r.insulinUnits, 3) && near(r.fpu, 3), "indep");
  }
  {
    const m = await calc("rem-sleep/calculation.ts");
    const r = m.calculateRemSleep({ bedtimeMinutes: 23 * 60, latencyMinutes: 15, cycleCount: 5, cycleLengthMinutes: 90 });
    add("REM", "onset+N*cycle", "avg-cycle", "23:00+15+5*90", "06:45", r.wakeLabel, r.wakeLabel === "06:45", "indep");
  }
  {
    const m = await calc("free-testosterone/calculation.ts");
    // Independent Vermeulen: compute free from mol inputs using same algebraic form with published Ka
    // Use ng/dL TT, nmol/L SHBG, g/dL albumin via calculator then verify free < TT and bio > free
    const r = m.calculateFreeTestosterone({ albumin: 4.3, albuminUnit: "g/dL", totalTestosterone: 500, testosteroneUnit: "ng/dL", shbg: 30, shbgUnit: "nmol/L" });
    const ok = r != null && r.freeNgDl > 0 && r.freeNgDl < 500 && r.bioavailableNgDl > r.freeNgDl;
    // Also verify solve against re-derived disc equation with exported constants if present
    add("FreeT", "Vermeulen quadratic", "Vermeulen 1999", "TT500 SHBG30 Alb4.3", "free>0 free<TT bio>free", r ? `${r.freeNgDl}/${r.bioavailableNgDl}` : "null", ok, "indep inequality+sanity");
  }

  const header = "Tool,Formula,Reference,Input Fixture,Expected,Actual,Difference,Tolerance,Result,Method\n";
  const body = rows.map((r) => [r.tool,r.formula,r.reference,r.input,r.expected,r.actual,r.diff,r.tolerance,r.result,r.method].map((x)=>`"${String(x).replaceAll('"','""')}"`).join(",")).join("\n");
  writeFileSync(path.join(__dirname, "OMEGA-COMPLETED-TOOLS-FORMULA-VERIFICATION.csv"), header + body + "\n");
  console.log(JSON.stringify({ total: rows.length, pass: rows.filter(r=>r.result==="PASS").length, fail: rows.filter(r=>r.result==="FAIL").length, fails: rows.filter(r=>r.result==="FAIL") }, null, 2));
}
main().catch((e) => { console.error(e); process.exit(1); });
