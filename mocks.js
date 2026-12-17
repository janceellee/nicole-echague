// Pictures for project pages, drawn in HTML. Every name, number and amount here is made up.
(function () {
  const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join("")}</tr>`;
  const tag = (t, k) => `<span class="mk-tag ${k}">${t}</span>`;
  const win = (title, body) => `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="mk-body">${body}</div></div>`;
  window.MOCKS = {
    "phone-panel": {
      alt: "Phone panel with a contact search, a live call and a text conversation",
      caption: "Search, call and text from one panel, without leaving the customer's record.",
      html: win("Phone panel", `<div class="mk-cols three">
        <div class="mk-pane"><div class="mk-input">Search name or number</div>
          <div class="mk-person on"><b>Alex Rivera</b><span>Texted 2 min ago</span><em>2</em></div>
          <div class="mk-person"><b>Jordan Lee</b><span>Missed call, 10:14 AM</span></div>
          <div class="mk-person"><b>Sam Carter</b><span>Voicemail, 0:24</span></div></div>
        <div class="mk-pane mk-call"><div class="mk-avatar">AR</div><b>Alex Rivera</b><span>(555) 555-0142</span><span class="mk-time">02:18 on call</span>
          <div class="mk-btns"><span>Mute</span><span>Notes</span><span class="end">End</span></div></div>
        <div class="mk-pane"><div class="mk-msg in">Hi, did my order ship yet?</div><div class="mk-msg out">Yes, it went out this morning. Here's your tracking link.<small>Sent by Casey Morgan</small></div><div class="mk-msg in">Got it, thank you!</div><div class="mk-input">Type a text</div></div>
      </div>`)
    },
    "ai-concierge": {
      alt: "Text conversation where the AI answers an order question, then hands a billing question to the team",
      caption: "It answers what it can check, and hands over what needs a person.",
      html: win("Conversation", `<div class="mk-cols two">
        <div class="mk-pane"><div class="mk-msg in">Where is my order?</div><div class="mk-msg out">It shipped yesterday and should arrive Thursday. I can resend the tracking link if you'd like.<small>AI assistant, after 5 minutes with no reply</small></div><div class="mk-msg in">Great. I was also charged twice?</div><div class="mk-msg out">Let me get our billing team to look at that for you.<small>AI assistant</small></div></div>
        <div class="mk-pane"><h4>What it checked first</h4><ul class="mk-list"><li>Latest paid order ${tag("Shipped", "ok")}</li><li>Last invoice ${tag("Paid", "ok")}</li><li>Is a teammate already replying? ${tag("No", "ok")}</li></ul>
          <h4>What happened next</h4><div class="mk-card"><b>Billing question</b><span>Assigned to the billing lead</span>${tag("Needs a person", "warn")}</div></div>
      </div>`)
    },
    "invoice-automation": {
      alt: "Table of refill invoices, some sent automatically and some held for review",
      caption: "Routine refills send themselves. Anything unusual waits, with the reason.",
      html: win("Refill invoices, today", `<div class="mk-scroll"><table class="mk-table"><thead><tr><th>Customer</th><th>Total</th><th>Check</th><th>Result</th></tr></thead><tbody>
        ${row("Alex Rivera", "$240", "Same items and prices as last order", tag("Sent 3:00 PM", "ok"))}
        ${row("Jordan Lee", "$185", "Same items and prices as last order", tag("Sent 3:00 PM", "ok"))}
        ${row("Sam Carter", "$0", "Total is zero", tag("Held for review", "warn"))}
        ${row("Taylor Brooks", "$310", "Earlier invoice still unpaid", tag("Paused", "warn"))}
        ${row("Morgan Diaz", "$265", "No email or phone on file", tag("Held for review", "warn"))}
      </tbody></table></div>`)
    },
    "ehr-sync": {
      alt: "The same patient in the health record and in Salesforce, with matching fields",
      caption: "The same person in both systems. Blanks get filled, and nothing is overwritten.",
      html: win("Sync, every 15 minutes", `<div class="mk-cols sync">
        <div class="mk-pane"><h4>Health record</h4><dl class="mk-dl"><dt>Name</dt><dd>Alex Rivera</dd><dt>Phone</dt><dd>(555) 555-0142</dd><dt>Email</dt><dd class="new">alex@example.com</dd><dt>Next visit</dt><dd>Jan 12, 2:00 PM</dd></dl></div>
        <div class="mk-arrows" aria-hidden="true">⇄</div>
        <div class="mk-pane"><h4>Salesforce</h4><dl class="mk-dl"><dt>Name</dt><dd>Alex Rivera</dd><dt>Phone</dt><dd>(555) 555-0142</dd><dt>Email</dt><dd>alex@example.com</dd><dt>Next visit</dt><dd class="new">Jan 12, 2:00 PM</dd></dl></div>
      </div><div class="mk-foot">${tag("2 blanks filled", "ok")} ${tag("1 unsure match left for the team", "warn")}</div>`)
    },
    "belkin-membership": {
      alt: "Membership website home page, followed by what happens after a sign-up",
      caption: "The live home page, then what happens after someone joins.",
      note: "The steps use a made-up customer.",
      html: win("mino.inc/belkin", `<img src="assets/site-4b.webp" width="1440" height="900" loading="lazy" alt="Belkin × Mino membership website home page">`) + `<div class="mk-steps">
        <div class="mk-card"><small>1. Website</small><b>Alex Rivera joins</b><span>Picks a monthly plan and pays by card</span>${tag("Paid", "ok")}</div>
        <div class="mk-card"><small>2. Salesforce</small><b>Record and task created</b><span>The concierge gets an alert to call</span>${tag("Contact today", "warn")}</div>
        <div class="mk-card"><small>3. Billing</small><b>Renews each month</b><span>Counted from the first completed visit</span>${tag("Active", "ok")}</div></div>`
    }
  };
})();
