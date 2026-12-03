# Suggested repository layout

## Project-level isolation
- rpo-icloud-root
- rpo-pls
- rpo-sma
- rpo-oms

## Workflow-level isolation (only where required)
- pls-masters, pls-production, pls-reports
- sma-vendor, sma-inventory, sma-logistics, sma-reports
- oms-orders, oms-fulfilment, oms-returns, oms-reports

Do not split every workflow automatically. Each extra repository adds versioning, CI/CD, dependency and integration overhead. Split only when a team genuinely needs source-code isolation or independent release ownership.
