# Probo conversation and handoff tuning

Normal replies now target 25–60 words and one useful question at a time. Visitors
can explicitly ask for more detail. Both advisor modes share the conversation
policy; the active plain-text mode also has a lower default output-token budget.
This changes prompting and response settings, not model weights.

The website removes the sticky free-scope banner and header scope button. The
conversation instead offers one inline review action after an explicit handoff
request. Names/emails explicitly typed by the visitor prefill its review form.
Only a successful submission with a saved lead ID triggers the confirmation;
sharing contact details in chat alone never submits a lead. Existing receipt
deduplication, chat correlation and CRM ownership remain intact.

The header identifies Probo as an AI guide. Greetings, starter questions, mobile
input sizing, background contrast, streaming cancellation and retry controls were
simplified. The website bridge now preserves the backend chat-session header.

Validation: contact-extraction checks, seven real-model prompt scenarios, isolated
production-build desktop/mobile interactions, and 35 split-transport checks passed.
The seven prompt scenarios produced 17–51 visible words, including pricing,
discovery, context memory, declined contact, explicit handoff and injection refusal.
The UI test confirms no sticky pitch after two turns, no unsolicited form,
prefilling, no silent submission, one confirmed send, retry and 320px layout.

The CRM release is `/var/www/projektsvision-control-releases/20261205-de0776e76f1a`,
Linux build `Wv5bij6I2Vf4Lp7XT11s0`. Linux build, contact extraction and 59 isolated
HTTP checks passed. Current provider credentials/configuration were preserved from
the active control service. A verified SQLite online backup preceded activation.
Only the control PM2 process was replaced; other applications and Nginx remained
unchanged. Old hashed CRM assets were retained for existing staff tabs.

Scoped recovery material is in
`/var/backups/projektsvision/probo-tuning-de0776e76f1a/`. If rollback is required,
replace only `projektsvision-control` with its `previous-launch.json`; retain the
current database and files. PM2 ecosystem restart alone did not update the working
directory during activation, so the release check rejected that attempt before a
scoped delete/start successfully selected the reviewed release. The startup dump
was then updated only for the control entry. Website-only presentation refinements
and this record were finalized after the backend archive was built.

The subsequent website presentation revision replaces the empty, fixed-height
welcome transcript with a content-sized introduction, a larger Probo avatar and
three stacked starter actions. The floating conversation uses a 384px width and
up to 560px height; the launcher hides while it is open. The panel now sits above
the site navigation, fixing the obscured header on short desktop viewports. A
single composer border replaces the doubled input focus ring. Its focus state,
close/reset controls and existing explicit lead-review flow remain accessible.

The production website build and mocked interaction gate passed. The gate checks
welcome and conversation bounds, header/composer hit testing and launcher hiding
at desktop, short desktop and mobile sizes down to 320px. Reviewed screenshots
include the welcome panel in the homepage context and mobile conversation.
