/* =====================================================================
   HOW PROOF WORKS - CONTENT
   Everything the page shows lives in this file. To add or change content,
   edit the text below; no other code needs to change.

   Light formatting allowed in any text: **bold** and `code`.
   status: "ready" | "draft" | "soon"   (controls the badge on process cards)
   ===================================================================== */
window.PROOF = {

  lastUpdated: "2026-12-17",   // YYYY-MM-DD, shown in the page footer. Bump this when you publish changes.

  company: {
    name: "Proof Media Mix",
    short: "Proof",
    tagline: "An experiential marketing agency that brings brands to life.",
  },

  // Shown prominently on the home page and referenced in the PO / expense processes
  eventRule: {
    title: "Every event needs a PO and an Emburse code. In that order.",
    text: "Every event must be tied to a **PO** and have an **Emburse code**, and the order matters: **PO first, then the Emburse code.**",
  },

  values: [
    { icon: "🤝", title: "Easiest team to work with", text: "Proof aims to be the easiest team to work with in the industry." },
    { icon: "💣", title: "Client emails are ticking time bombs", text: "Treat every client email as if it were a ticking time bomb. Respond fast, respond clearly." },
    { icon: "✅", title: "If it's not in proof.management, it's not real", text: "Log it in proof.management: expenses, POs, KPIs, photos, all of it. That's our source of truth." },
    { icon: "🧰", title: "One-stop shop", text: "We are a one-stop shop and will find a way to make it happen." },
  ],

  norms: [
    { label: "Office hours", value: "9–5", note: "Remote" },
    { label: "Reply during office hours", value: "< 10 min", note: "Client emails especially" },
    { label: "Reply outside office hours", value: "< 30 min", note: "Yes, really" },
  ],

  ambassadorNote: "Proof also runs an **Ambassador program**, led by Marvin Bahr, EVP, Ambassadors. You'll hear it mentioned alongside our event work.",

  clients: [
    {
      name: "Diageo",
      text: "Our largest client. Diageo owns a huge portfolio of liquor brands, and we manage many of them in an experiential capacity (events, activations, and programs that put the brand in front of people).",
      brands: ["Bulleit", "Blade & Bow", "Dickel", "Crown Royal", "Casamigos", "Smirnoff", "Captain Morgan"],
    },
  ],

  /* ---------- PEOPLE ---------- */
  leadership: [
    { title: "President", name: "Chuck Corcoran" },
    { title: "EVP, Operations", name: "Tom Mattes" },
    { title: "EVP, Client Services", name: "Colin Surprenant" },
    { title: "EVP, Ambassadors", name: "Marvin Bahr" },
  ],

  disciplines: [
    {
      id: "am", name: "Account Management", short: "Account Manager (AM)", motto: "Own the Client",
      items: ["Handle all client comms", "Curate the experience", "Build the budget", "Open POs", "Reconcile budgets"],
    },
    {
      id: "pm", name: "Project Management", short: "Project Manager (PM)", motto: "Own the Details",
      items: ["Handle inter-team comms", "Build the event plan", "Build the logistics plan", "Manage key vendors", "Build the pack list", "Expense codes", "Fiscal responsibility"],
    },
    {
      id: "prod", name: "Production Management", short: "Production Manager", motto: "Own the Execution",
      items: ["Manage production teams", "Build design", "Build strategy", "Asset management", "Own permitting & engineering", "Partner sourcing", "Drive efficiency"],
    },
  ],

  orgUrl: "https://proof.management/org",

  contacts: [
    { id: "valerie", name: "Valerie Corcoran", email: "valerie@proofmediamix.com", role: "HR & Payroll" },
    { id: "sam",     name: "Sam Olshansky",    email: "samo@proofmediamix.com",    role: "Scheduling" },
    { id: "blake",   name: "Blake Kern",       email: "blake@proofmediamix.com",   role: "Scheduling" },
    { id: "forrest", name: "Forrest Williams", email: "forrest@proofmediamix.com", role: "IT & access, expenses, budgets, SOWs & POs" },
    { id: "lindsay", name: "Lindsay Keenan",   email: "Lindsay@proofmediamix.com", role: "Expenses, budgets & reconciliation" },
  ],

  // The "Who do I ask?" picker
  askTopics: [
    { topic: "Payroll or HR question",            who: ["valerie"] },
    { topic: "Scheduling",                        who: ["sam", "blake"] },
    { topic: "Access to a tool / IT problem",     who: ["forrest"] },
    { topic: "An expense or Emburse question",    who: ["forrest", "lindsay"] },
    { topic: "Building or changing a budget",     who: ["forrest", "lindsay"] },
    { topic: "SOWs and POs",                      who: ["forrest"] },
    { topic: "Reconciling an event",              who: ["forrest", "lindsay"] },
  ],

  /* ---------- TOOLS ---------- */
  toolsIntro: "Everything flows into **proof.management**, and you'll have the permissions you need to see what you need to see. The golden rule: **if it is not entered in proof.management, it is not real.**",

  tools: [
    {
      id: "pm", name: "proof.management", icon: "🧭", url: "https://proof.management", urlLabel: "proof.management",
      what: "Our fully custom, in-house website, and the home of everything at the company. **If it is not entered in proof.management, it is not real.**",
      use: [
        "Expenses: every expense is tracked to its budget here",
        "Event progress: where each event stands from budget to reconciliation",
        "Scheduling",
        "KPIs: the touring team uploads KPI numbers and event photos here",
        "POs: logged here once they arrive",
        "Reconciliations, including agreed invoices with later dates",
        "The org page (proof.management/org): brand assignments and contact info for everyone",
        "...and much more",
      ],
      owner: "Forrest",
      note: "**Training:** Forrest walks you through proof.management personally. It's a growing platform that changes quickly, so this guide doesn't document individual screens. Ask Forrest when something looks different.",
    },
    {
      id: "emburse", name: "Emburse Spend", icon: "💳", url: "https://spend.emburse.com", urlLabel: "spend.emburse.com",
      what: "Expense management, for spending on either your corporate card or your personal card.",
      use: ["Tag every expense with a receipt, a business purpose, and an event", "Do it weekly: everything categorized by Wednesday"],
      owner: "Forrest and Lindsay",
      note: "Step-by-step instructions live in the **Expense Reporting** process: [see the walkthrough](#/process/expense-reporting).",
    },
    {
      id: "check", name: "Check Request Form", icon: "🧾", url: "https://forms.gle/u6Rdth5P7REhN2Ys5", urlLabel: "the form",
      what: "Internal register used to log check payments or ACH transactions.",
      use: ["Enter the payee, amount, due date, and address, then upload the invoice", "Need a W-9 (payee paid over $2,000/year, once per person)? Upload it with the invoice", "Checks are cut every Friday; submit by the Monday of that week. Mailed by USPS without tracking unless you ask for it in the notes", "Submitting sends it to Tom for approval and tracks the expense to your budget in proof.management", "Once the check is cut, you get a confirmation email", "Wires are required over $100,000. Under that they need a legitimate business reason. Always Valerie's approval and a verbal confirmation of banking details"],
      owner: "Forrest",
      
    },
  ],

  /* ---------- PROCESSES ---------- */
  // Order here = recommended learning order (it follows the life of an event).
  processes: [
    {
      id: "budgeting", name: "Budgeting", icon: "🧮", status: "ready", stage: "Before the event",
      summary: "Forecast costs and land on an estimate that works for the client.",
      purpose: "To forecast costs and land at an appropriate estimate for the client.",
      trigger: "Every single event or activity needs a budget. No exceptions.",
      steps: [
        { title: "Talk to the client", detail: "Learn about the event opportunity: what's their budget, and what do they want out of it?" },
        { title: "Call Forrest and Lindsay", detail: "Walk them through the event and the client's asks." },
        { title: "Build a line-itemed budget together", detail: "On that call, build the budget line by line so you can check that the client's asks are achievable within the scope and money allocated to the event." },
        { title: "Check the variable costs", detail: "Look at area and hotel costs. They swing a lot when there are large events in the same area." },
        { title: "Keep it current", detail: "When scope changes, update the budget **and tell the client**." },
      ],
      mistakes: [
        "Not updating the budget as event scope changes. If the client wasn't told, it's very hard to get extra funding after the fact.",
        "Forgetting that area and hotel costs are highly variable when large events are in town.",
      ],
      ask: ["forrest", "lindsay"],
      tips: ["SOW and PO tracking lives in proof.management."],
    },
    {
      id: "sow", name: "Statements of Work (SOWs)", icon: "✍️", status: "ready", stage: "Before the event",
      summary: "The document that gets a PO issued so the work is funded.",
      purpose: "To create a PO, which funds the activity.",
      trigger: "Any time we agree to work that doesn't already have a PO, we need a SOW.",
      steps: [
        { title: "Build a preliminary budget", detail: "Do this with Forrest and Lindsay (see Budgeting)." },
        { title: "Send it to Forrest", detail: "Include the budget **and who is signing the SOW**. Missing info slows everything down." },
        { title: "Forrest sends it to the client", detail: "The Account Manager is copied on the email." },
        { title: "Client signs the SOW", detail: "Once it's signed, the Diageo client makes a PO." },
      ],
      mistakes: [
        "Sending Forrest incomplete information.",
        "Late delivery of the SOW, which means we're working without funding.",
      ],
      ask: ["forrest"],
    },
    {
      id: "pos", name: "Purchase Orders (POs)", icon: "📑", status: "ready", stage: "Before the event",
      summary: "How the client funds an activity, and how we track it.",
      purpose: "To fund the activity.",
      trigger: "Follows a signed SOW. Happens before the event is executed.",
      steps: [
        { title: "SOW is signed", detail: "That's the green light for the client to open a PO." },
        { title: "Diageo opens a PO", detail: "The client creates the PO against the signed SOW." },
        { title: "Forrest receives the PO", detail: "It lands with Forrest." },
        { title: "Forrest logs it in proof.management", detail: "He shares the PO's information there, so everyone can see the funding." },
      ],
      mistakes: [
        "Putting an Emburse code on an event before it is tied to a PO. The order is always PO first, then the Emburse code.",
      ],
      todo: "Add how an Emburse code gets created and who requests it.",
      tips: ["**Every event must be tied to a PO and have an Emburse code, in that order:** PO first, then the Emburse code."],
      ask: ["forrest"],
    },
    {
      id: "event-plan", name: "Event Plan Entry", icon: "🗺️", status: "ready", stage: "Before the event",
      summary: "Get everything you learn about an event into proof.management, where it can be actioned.",
      purpose: "To take the information gathered from calls with the venue, the client, the production team, and the planning team and put it all in one place where it can be actioned.",
      trigger: "Any time you get concrete information about an event, enter it into proof.management.",
      steps: [
        { title: "Log in to proof.management", detail: "Head to proof.management." },
        { title: "Navigate to the event", detail: "Find the event you have new information for." },
        { title: "Enter the information", detail: "Place each piece of information in the relevant field of the event." },
      ],
      mistakes: [
        "**Late entry.** Our field team and scheduling team then have to make last-minute, often costly changes to the plan.",
        "**Incomplete entry.** The event won't sync correctly with Diageo's internal recap systems.",
      ],
      tips: ["If it is not entered in proof.management, it is not real."],
      note: "**Project Managers own the event plan.**",
      ask: [],
    },
    {
      id: "call-notes", name: "Call Notes", icon: "📞", status: "ready", stage: "During the project",
      summary: "Capture what was discussed and decided so the whole team can reference it.",
      purpose: "To track key client discussions, decisions, and action items for transparency and accountability.",
      trigger: "Following any internal or client-facing call.",
      steps: [
        { title: "Document the key takeaways", detail: "Capture the main discussion points and decisions from the call." },
        { title: "Assign the action items", detail: "Write down each action item and give every one a **clear owner**." },
        { title: "Upload the notes to proof.management", detail: "Upload them directly to proof.management so the team can reference them. If it's not there, it's not real." },
      ],
      mistakes: [
        "Waiting too long to capture notes after the call ends.",
        "Failing to assign clear owners to action items.",
        "Failing to send the recap to the client quickly.",
        "Missing the upload to proof.management.",
      ],
      ask: [],
    },
    {
      id: "check-requests", name: "Check Requests & Wires", icon: "🏦", status: "ready", stage: "During & after the event",
      summary: "How to get a vendor paid by check or ACH (and the rules for wires).",
      purpose: "Pay a payee while making sure the spend is approved and tracked against your budget.",
      trigger: "You need to pay a payee by check or ACH and have their invoice.",
      steps: [
        { title: "Check the W-9 rule", detail: "If we'll pay this payee more than **$2,000 per year**, we need a **W-9** from them. It's only needed **once per person**, so if they've already given us one, you're set. Otherwise you'll upload it on the form alongside the invoice." },
        { title: "Open the Check Request Form", detail: "Find it on the Tools page. Have the payee's invoice ready." },
        { title: "Enter the details", detail: "Fill in the **payee**, **amount**, **due date**, and **address**." },
        { title: "Upload the invoice (and W-9)", detail: "Attach the payee's invoice to the request. If a W-9 is required, upload it in the same spot as the invoice." },
        { title: "Add notes if you need tracking", detail: "Checks go out by **USPS with no tracking** by default. If you need tracking, say so in the notes." },
        { title: "Submit by Monday", detail: "Checks are cut **every Friday**, and the cutoff is the **Monday of that same week**. Submit by then to make that Friday's run. As soon as you submit, the request goes to **Tom** for approval." },
        { title: "It tracks itself", detail: "The expense is tracked to your budget in proof.management automatically." },
        { title: "Watch for the confirmation email", detail: "Once the check is cut, you'll get a **confirmation email**." },
      ],
      mistakes: [
        "Entering the wrong event code, so the expense is tracked to the wrong budget.",
        "Submitting after Monday and expecting the check that Friday. It will wait for the following week's run.",
        "Forgetting to ask for tracking in the notes. Without it, the check goes out by USPS with no tracking.",
        "Entering a request **after the event has been reconciled**. It throws off the accounting team and the decision-makers who already relied on the final numbers.",
      ],
      tips: [
        "**Check schedule:** checks are cut every **Friday**. The submission deadline is the **Monday of that same week**.",
        "**Delivery:** checks are mailed by **USPS with no tracking** by default. If you need tracking, put it in the notes.",
        "**W-9 requirement:** if we expect to pay a payee **more than $2,000 per year**, we need a W-9 from them. It's only needed **once per person**. Upload it on the Check Request Form in the same place as the invoice.",
        "**Wires are required for any payment over $100,000.** For smaller amounts, a wire is the exception: only with a legitimate business reason.",
        "**Every wire must be approved by Valerie.**",
        "**Verbally confirm the banking details** with a qualified representative of the payee before a wire goes out.",
      ],
      ask: ["valerie", "forrest"],
      todo: "Add how to request a W-9 from a payee.",
    },
    {
      id: "expense-reporting", name: "Expense Reporting", icon: "🧾", status: "ready", stage: "During & after the event",
      summary: "Tag every expense in Emburse Spend, every week, by Wednesday.",
      purpose: "Map expenses to the right cost center so we can reconcile our events and operations costs.",
      trigger: "All expenses must be categorized **weekly, by Wednesday**.",
      steps: [
        { title: "Log in to Emburse Spend", detail: "Head to spend.emburse.com. This covers spending on your corporate card or your personal card." },
        { title: "Attach a receipt", detail: "No receipt, no clean books. Collect them as you go." },
        { title: "Add the business purpose", detail: "A short, clear reason this spend happened." },
        { title: "Choose the correct event", detail: "This is how the cost lands on the right event for reconciliation." },
        { title: "Finish by Wednesday", detail: "Every week. Don't let them pile up." },
      ],
      mistakes: [
        "Getting behind on expenses.",
        "Not collecting receipts.",
        "Choosing the wrong event.",
      ],
      tips: ["Every event needs a PO and an Emburse code, in that order. If you can't find your event in Emburse, check that it has both."],
      ask: ["lindsay", "forrest"],
    },
    {
      id: "recaps", name: "Recaps", icon: "📸", status: "ready", stage: "After the event",
      summary: "The write-up (and photos) that tell the story of an event.",
      purpose: "To show our work to the client, to build a portfolio of what we've done, and to highlight our wins.", trigger: "The event concludes. The Client Services Manager owns the recap.", steps: [
        { title: "The event concludes", detail: "The clock starts: the touring team has **24 hours** to submit." },
        { title: "Touring team uploads photos and KPIs", detail: "They upload event photos and KPI numbers into proof.management. Unless a professional photographer was hired, these uploads are the source of the photos." },
        { title: "Check at the 24-hour mark", detail: "The Client Services Manager checks proof.management for the photos and KPI numbers." },
        { title: "Chase anything missing", detail: "If photos or KPIs haven't been submitted within 24 hours of the event ending, the Client Services Manager contacts the touring team to get them." },
        { title: "Write the recap", detail: "Use the photos and KPIs to build a recap with real detail (see the tips below)." },
        { title: "Upload the recap to the event", detail: "Add the finished recap to the event in proof.management. If it's not entered there, it's not real." },
      ], mistakes: [
        "A recap that just says \"the event was great.\" Add real detail.",
        "Finishing the recap but not uploading it to the event in proof.management.",
        "Waiting on the touring team instead of reaching out once 24 hours have passed.",
      ],
      tips: [
        "**Where the material comes from:** the touring team uploads event photos and KPI numbers into proof.management. Unless a professional photographer was hired for the event, those uploads are the source of the photos.",
        "Include more detail than \"the event was great\", plus photos of the asset.",
        "Get photos of consumers drinking the brand.",
        "Add a shot list to the event ahead of time.",
        "Hire a photographer when it makes sense. Their photos replace the touring team's uploads as the source.",
      ],
      ask: [],
    },
    {
      id: "reconciliation", name: "Reconciliation", icon: "⚖️", status: "ready", stage: "After the event",
      summary: "Compare budget to actuals and report final costs back to the brand.",
      purpose: "Determine the profitability of a given activity.",
      trigger: "All expenses for an event are in.",
      steps: [
        { title: "Make sure expenses are 'done'", detail: "Budgets can be reconciled at any time, but we need to know the expenses are complete. A running reconciliation is viewable in proof.management." },
        { title: "Set up a call with Forrest and Lindsay", detail: "Get time on the calendar to go through it together." },
        { title: "Review budgeted vs. actual expenses", detail: "Line by line. Where did we land against the plan?" },
        { title: "Land on a number", detail: "Agree on the final cost to report back to the brand." },
        { title: "Report final costs to the brand", detail: "Send the final number to the client." },
      ],
      mistakes: [
        "**Premature reconciliation:** reconciling before all expenses have landed. Fix: log any agreed invoices in proof.management, even if they carry a later date than usual.",
        "**Late reconciliation:** if a code stays open too long, erroneous expenses can land on it and get hard to unwind. Fix: reconcile as early as is practical.",
      ],
      ask: ["forrest", "lindsay"],
      tips: ["Reconciliation is triggered by time or by a request."],
    },
  ],

  /* ---------- GLOSSARY ---------- */
  glossary: [
    { term: "AM (Account Manager)", def: "Owns the client. Handles all client comms, builds the budget, opens POs, and reconciles budgets." },
    { term: "PM (Project Manager)", def: "Owns the details. Handles inter-team comms, the event plan, logistics plans, key vendors, pack lists, expense codes, and fiscal responsibility." },
    { term: "Production Manager", def: "Owns the execution. Manages production teams, design, strategy, assets, permitting, engineering, and partner sourcing." },
    { term: "Ambassador program", def: "A Proof program led by Marvin Bahr, EVP, Ambassadors." },
    { term: "Brand", def: "A product line we work on for a client, such as Bulleit or Crown Royal for Diageo." },
    { term: "CSM (Client Services Manager)", def: "Owns recaps, the post-event write-up and photos." },
    { term: "ACH", def: "An electronic bank transfer. Logged through the Check Request Form, same as checks." },
    { term: "Code (event code / Emburse code)", def: "The code expenses are tagged to for an event. Every event needs one, but only after it is tied to a PO. Leave one open too long and stray expenses can land on it." },
    { term: "Cost center", def: "The bucket an expense belongs to, so we can see what each event or operation really cost." },
    { term: "Diageo", def: "Our largest client, owner of many liquor brands." },
    { term: "Emburse Spend", def: "The tool for expense management at spend.emburse.com." },
    { term: "Experiential marketing", def: "Marketing that lets people experience a brand firsthand through events and activations, which is what Proof does." },
    { term: "PO (Purchase Order)", def: "The client's document that funds an activity. It follows a signed SOW." },
    { term: "proof.management", def: "Our fully custom internal website for expenses, event progress, scheduling, KPIs, POs, reconciliations, and more. If it is not entered here, it is not real." },
    { term: "W-9", def: "A tax form a payee fills out with their legal name, address and tax ID. We need one if we'll pay them more than $2,000 per year, but only once per person. It's uploaded on the Check Request Form with the invoice." },
    { term: "Wire", def: "A bank wire payment. Required for any payment over $100,000; below that, only with a legitimate business reason. Always approved by Valerie, with banking details verbally confirmed with a qualified representative of the payee." },
    { term: "Reconciliation", def: "Comparing budgeted vs. actual costs for an event to determine profitability, then reporting final costs to the brand." },
    { term: "Recap", def: "The post-event write-up and photos that show our work to the client, build our portfolio, and highlight our wins; owned by the Client Services Manager. Photos and KPIs come from the touring team's uploads in proof.management (or a professional photographer, if hired)." },
    { term: "SOW (Statement of Work)", def: "The agreement we send the client for new work. Once signed, the client opens a PO." },
  ],

  /* ---------- CHECKLIST (draft) ---------- */
  checklist: [
    { when: "Day 1", items: [
      "Read **How we work** and the three values",
      "Log in to Emburse Spend",
      "Get your proof.management training from Forrest",
      "Open proof.management and confirm you can see what you need",
      "Save the **Who do I ask?** contacts somewhere handy",
    ]},
    { when: "Week 1", items: [
      "Learn the event lifecycle: Budget → SOW → PO → Event → Expenses → Reconcile",
      "Categorize your first expenses in Emburse by Wednesday",
      "Work through every lesson in **Processes**",
    ]},
    { when: "Month 1", items: [
      "Pass the quiz",
      "Know which discipline (AM, PM, Production) owns what",
      "Be able to explain the budget → SOW → PO flow to someone else",
    ]},
  ],

  /* ---------- QUIZ ---------- */
  // topic = a process id (shows on that process page) or "general"
  quiz: [
    { id: "q1", topic: "expense-reporting", q: "By when each week should all your expenses be categorized?", options: ["Monday", "Wednesday", "Friday", "End of the month"], answer: 1, why: "Weekly, by Wednesday. Falling behind is the #1 expense mistake." },
    { id: "q2", topic: "expense-reporting", q: "What three things go on every expense in Emburse Spend?", options: ["Receipt, business purpose, event", "Receipt, client name, date", "Business purpose, card number, manager", "Event, brand, PO number"], answer: 0, why: "Receipt, business purpose, and event. The event is how costs land in the right place." },
    { id: "q3", topic: "sow", q: "A client signs a SOW. What happens next?", options: ["We start reconciling", "The Diageo client opens a PO", "We submit expenses", "Nothing until the event"], answer: 1, why: "A signed SOW leads to a PO from the client, and the PO is what funds the work." },
    { id: "q4", topic: "sow", q: "Who sends the SOW to the client?", options: ["The Account Manager alone", "The client does", "Forrest, with the Account Manager copied", "Lindsay"], answer: 2, why: "Send Forrest the budget and the signer; he sends it out with the AM on copy." },
    { id: "q5", topic: "sow", q: "What's the risk of delivering a SOW late?", options: ["The client gets annoyed but nothing else", "We end up working without funding", "The budget resets", "The event gets cancelled"], answer: 1, why: "No SOW means no PO, and no PO means no funding." },
    { id: "q6", topic: "pos", q: "After Forrest receives a PO, what does he do?", options: ["Emails it to the brand", "Shares its info in proof.management", "Files it for reconciliation", "Nothing"], answer: 1, why: "POs get logged in proof.management so the funding is visible to everyone." },
    { id: "q7", topic: "reconciliation", q: "Why should you reconcile as early as practical?", options: ["It's a company rule", "A code left open too long collects erroneous expenses that are hard to unwind", "Clients pay faster", "Emburse closes the event"], answer: 1, why: "Stray expenses can land on an open code and become difficult to unwind." },
    { id: "q8", topic: "reconciliation", q: "An event just ended, but you know a vendor invoice dated later is coming. What's the best move?", options: ["Reconcile now and fix it later", "Log the agreed invoice in proof.management so reconciliation is accurate", "Ignore it", "Cancel the reconciliation"], answer: 1, why: "Logging agreed invoices with later dates avoids a premature reconciliation." },
    { id: "q9", topic: "reconciliation", q: "What is reconciliation ultimately for?", options: ["Paying vendors", "Determining profitability of an activity", "Opening a PO", "Tagging expenses"], answer: 1, why: "We compare budget vs. actual to determine profitability, then report final costs to the brand." },
    { id: "q10", topic: "budgeting", q: "The scope of an event grows. What must you do?", options: ["Nothing, the original budget stands", "Update the budget and communicate it to the client", "Wait until reconciliation", "Ask the venue"], answer: 1, why: "If the client isn't told, it's hard to get extra funding after the fact." },
    { id: "q11", topic: "budgeting", q: "Which event needs a budget?", options: ["Only big ones", "Only Diageo events", "Every single event or activity", "Only ones without a PO"], answer: 2, why: "Every event or activity gets a budget." },
    { id: "q11b", topic: "recaps", q: "An event ended yesterday and the touring team hasn't uploaded photos or KPIs. Who reaches out, and when?", options: ["The Account Manager, after a week", "The Client Services Manager, once 24 hours have passed", "Forrest, at reconciliation", "Nobody. The recap can skip them"], answer: 1, why: "The Client Services Manager contacts the touring team if photos and KPIs aren't in proof.management within 24 hours of the event ending." },
    { id: "q16", topic: "check-requests", q: "You submit a check request. Who approves it?", options: ["Forrest", "Tom", "Lindsay", "It's automatic"], answer: 1, why: "The request goes straight to Tom for approval, and the expense is tracked to your budget in proof.management." },
    { id: "q17", topic: "check-requests", q: "Which of these is required before a wire goes out?", options: ["A verbal confirmation of banking details with a qualified payee representative", "An email from the payee", "Nothing if it's urgent", "A second invoice"], answer: 0, why: "Wires also need a legitimate business reason and Valerie's approval." },
    { id: "q18", topic: "check-requests", q: "Which fields do you fill in on the Check Request Form?", options: ["Payee, amount, due date, address, plus an uploaded invoice", "Event name and PO only", "Card number and receipt", "Just the invoice"], answer: 0, why: "Payee, amount, due date, and address, and you upload the invoice." },
    { id: "q19", topic: "check-requests", q: "When do we need a W-9 from a payee?", options: ["Never, for vendors", "If we'll pay them more than $2,000 per year", "Only for wires", "Only for payments over $10,000"], answer: 1, why: "Over $2,000 per year means we need a W-9 from them, but only once per person." },
    { id: "q20", topic: "general", q: "Your vendor agreed to a price on a call, but nothing is entered anywhere yet. How real is it?", options: ["Real, since you talked about it", "Not real until it's entered in proof.management", "Real once Forrest emails back", "Real after the event"], answer: 1, why: "If it is not entered in proof.management, it is not real." },
    { id: "q21", topic: "pos", q: "What's required for every event, and in what order?", options: ["An Emburse code first, then a PO", "A PO first, then an Emburse code", "Either order is fine", "Only a PO. Emburse codes are optional"], answer: 1, why: "Every event must be tied to a PO and have an Emburse code, in that order: PO first, then the Emburse code." },
    { id: "q22", topic: "call-notes", q: "Which of these is a common call-notes mistake?", options: ["Assigning an owner to every action item", "Uploading the notes to proof.management", "Waiting too long after the call to capture the notes", "Sending the client a quick recap"], answer: 2, why: "Capture notes soon after the call, assign clear owners, send the client a recap quickly, and upload to proof.management." },
    { id: "q23", topic: "check-requests", q: "Checks are cut on Fridays. When must you submit to make that Friday's run?", options: ["Thursday", "The Monday of that same week", "The Friday before", "Any time that day"], answer: 1, why: "Checks are cut every Friday, and the submission deadline is the Monday of that week." },
    { id: "q24", topic: "check-requests", q: "A payee must be paid $150,000. How?", options: ["A check, mailed by USPS", "ACH", "A wire. They're required for any payment over $100,000", "Split into two checks"], answer: 2, why: "A wire is required for any payment over $100,000." },
    { id: "q25", topic: "check-requests", q: "You need proof a check was delivered. What do you do?", options: ["Nothing. Checks are tracked by default", "Put the tracking request in the notes", "Email Tom after it's mailed", "Hand-deliver it"], answer: 1, why: "Checks go by USPS with no tracking unless you ask for it in the notes." },
    { id: "q12", topic: "general", q: "A client emails at 6pm, after office hours. How fast do you reply?", options: ["Next morning", "Within 30 minutes", "Within 2 hours", "Whenever"], answer: 1, why: "< 10 min in office hours, < 30 min outside them. Client emails are ticking time bombs." },
    { id: "q13", topic: "general", q: "Where does everything flow into?", options: ["Emburse Spend", "Email", "proof.management", "The check request form"], answer: 2, why: "proof.management is the system of record." },
    { id: "q14", topic: "general", q: "Who do you ask about payroll?", options: ["Forrest", "Valerie Corcoran", "Lindsay", "Sam"], answer: 1, why: "Valerie handles HR and payroll." },
    { id: "q15", topic: "general", q: "Which discipline \"owns the details\"?", options: ["Account Management", "Project Management", "Production Management", "Creative"], answer: 1, why: "AMs own the client, PMs own the details, and Production owns the execution." },
  ],
};
