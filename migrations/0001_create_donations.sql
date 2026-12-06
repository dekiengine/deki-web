-- Ko-fi donations, one row per webhook.
--
-- Ko-fi posts to /api/kofi every time money arrives. The bar on /donate/ adds
-- up the last 30 days of this table, so it moves the moment a donation lands
-- rather than the next time somebody runs a script.
--
-- kofi_id is Ko-fi's own message id: it is unique, and Ko-fi retries a webhook
-- it thinks failed, so the insert ignores a repeat instead of counting it
-- twice.
--
-- Nothing about the donor is kept: the amount, the currency and the time are
-- all the bar needs.
CREATE TABLE IF NOT EXISTS donations (
  kofi_id     TEXT PRIMARY KEY,
  received_at TEXT NOT NULL,          -- ISO 8601, when the webhook arrived
  amount      REAL NOT NULL,          -- as Ko-fi sent it
  currency    TEXT NOT NULL,          -- 'EUR', 'USD', ...
  kind        TEXT NOT NULL           -- Donation | Subscription | Shop Order | ...
);

CREATE INDEX IF NOT EXISTS donations_received_at ON donations (received_at);
