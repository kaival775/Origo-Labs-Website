// Aggregated figures supplied by Origo Labs. No runtime database or log files ship to the browser.
export const snapshot = {
  sessions: 43, messages: 838, rows: 44, input: 1686255, output: 217354,
  spend: 1.23, models: 10, passed: 59, skipped: 1,
  dispatch: [80, 90], cloud: 540,
  tools: [['terminal', 136], ['execute_code', 69], ['vision_analyze', 50], ['read_file', 30], ['write_file', 24]],
}

export const records = [
  {
    title: 'Tool calls and test coverage',
    source: 'state.db · pytest',
    items: [
      ['Payload guard', 'Indra checks tool arguments before dispatch. If an argument is missing or too long, it reports the schema difference, character overage and how to split the call. The ledger recorded two payload_dropped events.'],
      ['Circuit breaker', 'After two identical failures in a session, Indra stops retrying the same call and suggests a corrective step. The ledger recorded one circuit_open event. All 13 tests in test_phase1_reliability passed.'],
      ['Targeted tests', 'The December 12 source report records 60 tests in 4.611 seconds, including one skip. The 19 new checks cover session continuity, model compatibility, file access and retrieval permissions.'],
    ],
  },
  {
    title: 'A failed write recovered in four steps',
    source: 'EVIDENCE.md',
    items: [
      ['Three dropped calls', 'In a separate portfolio build, three write_file calls failed on meta/muse-ember-1.1:free. Indra switched to smaller appends. The model charge for this run was $0.00.'],
      ['Four appends', 'The file grew from 4,536 to 8,857 to 11,493 to 15,689 bytes. The HTTP check returned 200. Indra saved the recovery as a reusable 447-byte skill named 3d-portfolio-build.'],
    ],
  },
  {
    title: 'Why Indra rejected an upgrade',
    source: 'PHASE2_BENCH.md · b721f1028159',
    items: [
      ['149 tool-error signals', 'Indra uses recurring errors in state.db to propose changes in a sandbox. The bench.py gate checks whether a candidate meets the accuracy requirement before promotion.'],
      ['Three read-only tasks', 'Qwen3.5-4B completed 0 of 3 tasks successfully. Hermes 3 8B and Qwen2.5 Coder 14B each completed 2 of 3 in about three seconds when warm. The cloud baseline completed all three in about two seconds.'],
      ['keep=False', 'The gate rejected the change. Applying a proposal requires explicit approval and creates a snapshot for rollback. Indra stayed in propose-only mode. All 10 tests in test_phase2_self_upgrade passed.'],
      ['Rollback without Git', 'Before editing, Indra saves a timestamped phase1-snapshot-* copy so the previous state can be restored in one step.'],
    ],
  },
  {
    title: 'Parallel tasks and mobile approvals',
    source: 'deleg_a398ef13 · COST_RECEIPT.md',
    items: [
      ['Gateway snapshot', 'hermes-gateway v0.21.0 ran alongside app/ v1.7.2. Telegram reported connected with error_code: None. Telegram supports mobile approvals. The installed adapters were slack-bolt==1.30.0, slack-sdk==3.43.0 and python-telegram-bot[webhooks]==22.8.'],
      ['Task A · link audit', 'One of 48 workspace links resolved and 47 were missing. The audit took 97.9 seconds across 8 API calls at $0.00. The receipt lists 29,929 + 480 input tokens and 3,262 + 16 output tokens.'],
      ['SHA-256 prefixes', 'subtask-0-result.txt (2,224 bytes) · c44ecff5bd67975b. COST_RECEIPT.md · 41e8f7180527a316. These are the first 16 characters of each digest.'],
      ['Tasks B and C · blocked locally', 'The outbound policy stopped both tasks before any external model call, in 0.73 and 0.70 seconds respectively. Each cost $0.00. The recorded reason was “Model request stopped by the local outbound policy”.'],
    ],
  },
  {
    title: 'Integrity after cleanup',
    source: 'CLEANUP_MANIFEST.md',
    items: [
      ['588.9 MB reclaimed', 'The cleanup scanned 208,878 files and left dist/ intact. The earlier 41-test suite reported OK after cleanup and the local HTTP check returned 200.'],
    ],
  },
]

export const comparison = [
  ['Model choice', 'Provider and pricing depend on the CLI.', 'Bring your own model. Route across compatible local and cloud providers. The recorded ledger covers 10 models.'],
  ['Tool failures', 'Retries can consume more tokens.', 'Validate arguments and stop repeated failures before another retry.'],
  ['Recovery', 'May require a new prompt or manual fix.', 'Split oversized writes and benchmark proposed fixes before promotion.'],
  ['Evidence', 'Output and audit logs vary by tool.', 'Review EVIDENCE.md, SHA-256 digests, HTTP status, exit codes and cost receipts.'],
  ['Session continuity', 'History support varies across providers.', 'Resume a saved conversation after restart and clean incompatible history when switching models.'],
  ['Remote control', 'Background jobs and approvals depend on the service.', 'Schedule jobs with cron, run parallel subagents and approve requests in Telegram.'],
  ['Data boundary', 'A remote model receives the context sent to it.', 'Local search supports read, metadata-only and denied paths. Hosted models receive the context you send.'],
]
