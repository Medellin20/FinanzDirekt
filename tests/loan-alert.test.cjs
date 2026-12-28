const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

function load(file, mocks) {
  const context = { exports: {}, require, URL, AbortSignal, ...mocks };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, context);
  return context.exports;
}

const data = {
  nom: "Prueba", prenom: "Ana", email: "ana@example.org", telephone: "+34000000000",
  montant: 12345, duree: 24, revenuMensuel: 7777, adresse: "Dirección privada",
};

test("un seul enregistrement et un seul avis pour deux dépôts simultanés", async () => {
  const rows = new Map();
  const store = load("lib/store.ts", {
    process,
    require(name) {
      if (name !== "./supabase") return require(name);
      return {
        hasSupabaseConfig: () => true,
        getSupabase: () => ({ from: () => ({
          async insert(row) {
            if (rows.has(row.id)) return { error: { code: "23505" } };
            rows.set(row.id, row);
            return {};
          },
        }) }),
      };
    },
  });
  const alerts = [];
  const route = load("app/api/demandes/route.ts", {
    require(name) {
      if (name === "@/lib/store") return store;
      if (name === "@/lib/auth") return {};
      if (name === "@/lib/loan-alert") return { notifyLoan: async d => {
        alerts.push(rows.has(d.id));
        throw new Error("offline");
      }};
      return require(name);
    },
  });
  const post = () => route.POST({ headers: new Headers({"Idempotency-Key":"1234567890123456"}), json: async () => data });
  const responses = await Promise.all([post(), post()]);
  assert.deepEqual(responses.map(r => r.status), [201, 201]);
  assert.deepEqual(await responses[0].json(), await responses[1].json());
  assert.equal(rows.size, 1);
  assert.deepEqual(alerts, [true]);
});

test("Resend réutilise le même message et la même clé après erreur temporaire", async () => {
  const sent = [];
  const { notifyLoan } = load("lib/loan-alert.ts", {
    process: { env: { RESEND_API_KEY: "mock", RESEND_FROM_EMAIL: "from@example.org", ALERT_EMAIL: "to@example.org" } },
    setTimeout: fn => fn(),
    fetch: async (_, options) => {
      sent.push(options);
      return sent.length === 1 ? { status: 429 } : { ok: true, json: async () => ({ id: "mock-email" }) };
    },
  });
  const accepted = await notifyLoan({ ...data, id: "DEM-TEST", createdAt: "2026-01-01T10:30:00Z" });
  assert.equal(accepted, true);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].body, sent[1].body);
  for (const call of sent) assert.equal(call.headers["Idempotency-Key"], "loan/DEM-TEST");
  const { to, text } = JSON.parse(sent[0].body);
  assert.deepEqual(to, ["to@example.org"]);
  for (const value of ["Ana", "Prueba", data.email, data.telephone, "12.345", "24 meses", "11:30", "https://ibercapital.agency/admin?solicitud=DEM-TEST"]) assert.ok(text.includes(value), value);
  assert.doesNotMatch(text, /7777|Dirección privada/);
});
