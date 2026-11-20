// Updates only the six backend/database planning records in the 47 existing folders.
// Existing design specifications and source packages are never written.
const fs = require("node:fs"),
  path = require("node:path");
const root = path.resolve(__dirname, "../..");
const groups = [
  [
    ["B1.1"],
    ["routes/accounts.ts", "services/challenges.ts"],
    "Validator tests and live role exclusivity passed. Registration/SMTP/provider end-to-end checks remain open.",
    "Reviewed Terms/Privacy versions.",
  ],
  [
    ["S1.1"],
    [
      "routes/supplier-registration.ts",
      "services/files.ts",
      "services/challenges.ts",
    ],
    "Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open.",
    "Reviewed Terms/Privacy/Supplier Terms versions.",
  ],
  [
    ["B1.2", "S1.2"],
    ["app.ts", "core/security.ts", "services/challenges.ts"],
    "Code-digest and HTTP access-denial tests passed. Actual delivery, attempt/cooldown/session integration remains open.",
    "Controlled real mailbox verification.",
  ],
  [
    ["B1.3", "S1.3"],
    ["routes/account-security.ts"],
    "Typechecked. Full generic recovery, capability use and provider-session scenario checks remain open.",
    "Controlled real mailbox/provider checks.",
  ],
  [
    ["B1.4", "S1.4"],
    ["app.ts", "core/security.ts"],
    "Typechecked. Repeated logout/provider revocation and device-state clearing integration remain open.",
    "Frontend device-state integration.",
  ],
  [
    ["B1.5", "S1.5"],
    [
      "routes/accounts.ts",
      "routes/settings.ts",
      "routes/account-security.ts",
      "services/datasets.ts",
    ],
    "Shared validators and identity constraints passed. Full owner CRUD/new-email/password/provider checks remain open.",
    "Official location dataset for address operations; controlled email checks.",
  ],
  [
    ["B2.1", "B2.2"],
    ["routes/marketplace.ts", "services/search.ts", "core/pagination.ts"],
    "Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.",
    "Official catalog/location/synonym data and reviewed current agreements.",
  ],
  [
    ["B2.3", "B3.1"],
    ["routes/marketplace.ts"],
    "Typechecked; private permit fields are excluded by the public Store query. Successful catalog HTTP projections remain open.",
    "Official catalog/location data and reviewed current agreements.",
  ],
  [
    ["B4.1", "B4.2"],
    ["routes/marketplace.ts", "routes/feature-contracts.ts"],
    "Typechecked. Cart grouping/add-versus-replace/removal/choice HTTP scenarios remain open.",
    "Frontend integration and eligible listings.",
  ],
  [
    ["B4.3"],
    ["routes/checkout.ts", "services/quotes.ts", "services/datasets.ts"],
    "Actual delivery placement exercised address/fee handling; quote HTTP and address ownership edge checks remain open.",
    "Official location dataset and current agreements.",
  ],
  [
    ["B4.4"],
    ["routes/commerce.ts", "services/commerce.ts", "services/quotes.ts"],
    "Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed.",
    "Published policy versions/real catalog; concurrency and frontend acceptance.",
  ],
  [
    ["B4.5"],
    ["services/commerce.ts", "core/money.ts"],
    "Live placement/cash integrity and exact-cash unit checks passed. No independent payment-settings mutation is created.",
    "Frontend cash-method projection acceptance.",
  ],
  [
    ["B4.6"],
    ["routes/checkout.ts"],
    "Live checkout identity/replay passed through the placement service. Confirmation HTTP projection/frontend acceptance remains open.",
    "Frontend integration.",
  ],
  [
    ["B5.1", "S5.1"],
    ["routes/commerce.ts", "services/order-view.ts", "services/commerce.ts"],
    "Action projection/privacy unit tests and terminal Supplier replay passed. Complete read authorization/pagination scenarios remain open.",
    "Frontend integration and full read-route matrix.",
  ],
  [
    ["B5.2", "S5.3"],
    ["services/commerce.ts", "services/deadlines.ts"],
    "Live cancellation decline/resumption, silence restoration and double-restock prevention passed. Full races/direct-cancel/manual-answer matrix remains open.",
    "Cross-connection race and frontend checks.",
  ],
  [
    ["B5.3"],
    ["services/commerce.ts", "services/deadlines.ts", "workers/deadlines.ts"],
    "Live Buyer confirmation and qualifying-report 72/168-hour completion passed; pure deadline equality tests passed.",
    "Hosted worker scheduling, concurrency and frontend checks.",
  ],
  [
    ["B5.4", "S6.1"],
    ["routes/commerce.ts", "services/commerce.ts", "services/order-view.ts"],
    "Live Ready/dispatch/failure transitions, terminal masking and pure clock-origin tests passed.",
    "Full fulfillment read/HTTP/frontend scenarios.",
  ],
  [
    ["B5.5", "S7.1"],
    ["routes/commerce.ts", "services/order-view.ts"],
    "Live snapshot immutability and terminal replay privacy passed. Complete history/pagination HTTP checks remain open.",
    "Frontend history integration.",
  ],
  [
    ["B6.1", "S8.1"],
    ["routes/accounts.ts", "services/commerce.ts", "workers/deadlines.ts"],
    "Transactional notice writes participated in live actions. Recipient reads, permit/reminder timing and complete deduplication checks remain open.",
    "Foreground frontend polling and hosted worker scheduling.",
  ],
  [
    ["B7.1", "S9.1"],
    ["routes/reports.ts", "services/deadlines.ts", "services/files.ts"],
    "Live cross-order report-line rejection and report completion extension passed. Submission/view/private-photo HTTP matrix remains open.",
    "Controlled Storage round trips and frontend acceptance.",
  ],
  [
    ["S2.1"],
    [
      "routes/marketplace.ts",
      "routes/settings.ts",
      "routes/feature-contracts.ts",
    ],
    "Typechecked; schema permits only one Store/current permit and retains histories. Publication/replacement HTTP acceptance remains open.",
    "Official location data, reviewed agreements and controlled permit uploads.",
  ],
  [
    ["S2.2"],
    ["routes/feature-contracts.ts", "services/commerce.ts"],
    "Live cash-method/order consistency was exercised; fulfillment-derived method projection is implemented.",
    "Frontend projection acceptance.",
  ],
  [
    ["S3.1"],
    ["routes/marketplace.ts", "routes/feature-contracts.ts"],
    "Typechecked; delivery fee path exercised in live placement. Full zone overlap/coverage/settings HTTP tests remain open.",
    "Official location dataset.",
  ],
  [
    ["S4.1"],
    ["routes/feature-contracts.ts", "services/datasets.ts"],
    "Typechecked. Definition/range/origin/suggestion scenarios await official dataset fixtures.",
    "Official categories/item types/specification units/ranges/origins.",
  ],
  [
    ["S4.2"],
    ["routes/marketplace.ts", "routes/files.ts", "services/datasets.ts"],
    "File signature/size unit checks passed. Product creation and real file/database staged failure scenarios remain open.",
    "Official catalog/location data; completed Store and controlled uploads.",
  ],
  [
    ["S4.3"],
    ["routes/marketplace.ts", "routes/feature-contracts.ts"],
    "Live immutable order snapshots passed. Owner edit/logical removal HTTP scenarios remain open.",
    "Official catalog and frontend integration.",
  ],
  [
    ["S4.4"],
    ["routes/feature-contracts.ts", "services/commerce.ts"],
    "Live exact-once acceptance/restock exercised inventory locking/ledger. Direct adjustment/price bounds and concurrent overwrite tests remain open.",
    "Cross-connection inventory race tests and frontend integration.",
  ],
  [
    ["S5.2"],
    ["services/commerce.ts", "routes/commerce.ts"],
    "Live exact-once whole-order deduction/replay passed. Insufficient multi-line stock/decline correction/concurrency matrix remains open.",
    "Full negative/parallel acceptance scenarios.",
  ],
  [
    ["S5.4"],
    ["services/commerce.ts", "services/deadlines.ts", "workers/deadlines.ts"],
    "Live Ready branches and pure deadline/cancellation-priority checks passed. Preparation expiry/race/reminder matrix remains open.",
    "Worker scheduling and frontend acceptance.",
  ],
  [
    ["S5.5"],
    ["routes/reports.ts", "services/commerce.ts"],
    "Live second-delivery-failure final attribution passed. Failure-record listing and complete attribution matrix remain open.",
    "Frontend private failure-record checks.",
  ],
  [
    ["S6.2"],
    ["services/commerce.ts", "services/deadlines.ts"],
    "Live first/second delivery failure and explicit exact manual restoration passed. Retry-deadline races/refusal matrix remains open.",
    "Cross-connection retry/worker races and frontend acceptance.",
  ],
  [
    ["S6.3"],
    ["services/commerce.ts", "core/money.ts"],
    "Live cash/payment/handover atomicity, short-cash nonpayment and deferred invalid-Paid rejection passed.",
    "Full delivery cash/HTTP/frontend matrix.",
  ],
  [
    ["S6.4"],
    ["services/commerce.ts", "services/deadlines.ts"],
    "Live pickup cash shortage and successful handover passed; 168-hour pickup deadline unit test passed.",
    "Pickup expiry worker/race and frontend checks.",
  ],
  [
    ["S7.2"],
    ["routes/testing.ts", "services/deadlines.ts", "tests/live-database.ts"],
    "Normal server test routes return 404. Injected-clock pure/live fixture checks passed; complete harness HTTP operator checks remain open.",
    "Explicit isolated harness only; never a normal-user/production route.",
  ],
];
const byId = new Map(
  groups.flatMap(([ids, files, verification, blockers]) =>
    ids.map((id) => [id, { files, verification, blockers }]),
  ),
);
const folders = fs
  .readdirSync(path.join(root, "specs"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^[BS]\d+\.\d+-/.test(d.name))
  .map((d) => d.name)
  .sort();
if (folders.length !== 47 || byId.size !== 47)
  throw Error("Expected exact 47-folder implementation map.");
const marker = "## Development implementation record — 18 November 2026";
const reportRows = [];
const records = [];
for (const folder of folders) {
  const id = folder.match(/^([BS]\d+\.\d+)/)[1],
    info = byId.get(id);
  if (!info) throw Error("Unmapped feature " + id);
  const dir = path.join(root, "specs", folder),
    source = fs.readFileSync(path.join(dir, "spec.md"), "utf8");
  const links = info.files.map((f) => `[${f}](../../api/${f.startsWith("tests/") ? "" : "src/"}${f})`).join(", ");
  const common = `\n\n${marker}\n\nBackend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.\n\nRuntime ownership: ${links}. Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).\n\nVerification boundary: ${info.verification}\n\nPrerequisites/remaining work: ${info.blockers} Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).\n`;
  const extra = {
    "spec.md":
      "\nThe approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.\n",
    "backend-spec.md":
      "\nThe route-local Zod schemas in the linked implementation define exact development inputs, types, bounds and allowed fields. IDs/read projections and errors follow the shared API contract. Original proposed paths are implemented directly or delegated through routes/aliases.ts; no duplicate role-specific auth engines were created.\n",
    "database-spec.md":
      "\nThe planning operation label is not a deployed SQL function. Atomic operations use the linked PostgreSQL transaction services and versioned constraints/triggers. Direct anon/authenticated application-table grants are denied with RLS enabled; Express is the gateway. Preserve managed Auth/Storage ownership and historical rows.\n",
    "plan.md":
      "\nHandoff: shared runtime/schema and this feature implementation added → targeted shared/live verification recorded → supply applicable official resources → complete feature API/database negative and parallel checks → connect existing frontend → acceptance review. No commit/push/deployment is implied.\n",
    "tasks.md":
      "\n- [x] Add backend/database implementation and concrete runtime ownership.\n- [x] Prepare/apply the shared versioned schema to canvas-dev.\n- [x] Record the actual shared/targeted verification boundary.\n- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.\n- [ ] Connect and verify the existing frontend screens.\n- [ ] Project Lead acceptance/source review and remaining external decisions.\n",
    "verification.md":
      "\nGlobal evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.\n",
  };
  for (const name of Object.keys(extra)) {
    const p = path.join(dir, name);
    let text = fs.readFileSync(p, "utf8");
    if (text.includes(marker)) continue;
    if (name === "tasks.md") {
      text = text.replace(
        "All tasks are Open; document creation does not mark feature work complete.",
        "The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.",
      );
      const statuses = {
        "CONTRACT-1":
          "Development contract implemented; frontend contract checks pending",
        "DB-1": "Done",
        "DB-2": "SQL prepared and applied",
        "BE-1": "Implementation added; acceptance pending",
        "DB-3":
          "Applied; targeted live checks passed; complete feature verification pending",
        "FE-1": "Pending; existing frontend unchanged",
        "VERIFY-1": "Targeted evidence below; remaining cases pending",
        "VERIFY-2": "Evidence recorded; acceptance pending",
        "LEAD-2": "Pending completion review",
      };
      text = text
        .split(/\r?\n/)
        .map((line) => {
          const m = line.match(/^\| ([A-Z]+-\d+) \|/);
          if (!m || !statuses[m[1]]) return line;
          return line.replace(/\| Open \|$/, "| " + statuses[m[1]] + " |");
        })
        .join("\n");
    }
    fs.writeFileSync(p, text + common + extra[name]);
  }
  records.push({
    feature: id,
    folder,
    status: "implementation added; acceptance pending",
    backendFiles: info.files.map((f) => (f.startsWith("tests/") ? "api/" : "api/src/") + f),
    verification: info.verification,
    blockers: info.blockers,
  });
  reportRows.push(
    `| [${id}](../specs/${folder}/verification.md) | ${folder.slice(id.length + 1).replaceAll("-", " ")} | ${info.files.map((f) => "`" + f + "`").join(", ")} | ${info.verification} |`,
  );
}
fs.writeFileSync(
  path.join(root, "docs/backend-feature-status.json"),
  JSON.stringify(records, null, 2) + "\n",
);
const report = path.join(root, "docs/backend-implementation-report.md");
let contents = fs.readFileSync(report, "utf8");
if (!contents.includes("<!-- feature-map-generated -->"))
  fs.appendFileSync(
    report,
    "\n<!-- feature-map-generated -->\n\n| Feature | Scope | Runtime files under api/src | Actual verification boundary |\n|---|---|---|---|\n" +
      reportRows.join("\n") +
      "\n",
  );
console.log(
  JSON.stringify({
    featureFolders: folders.length,
    recordsUpdated: folders.length * 6,
    frontendDesignsWritten: 0,
  }),
);
