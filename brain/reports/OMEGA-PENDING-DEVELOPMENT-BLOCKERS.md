# OMEGA Pending Development — Blockers

## Resolved during session

### MongoDB Atlas SRV DNS (`querySrv EBADRESP`)

- Early tools were parked as **MODULE_READY / Issued** when SRV lookup failed.
- Later assigns succeeded via process-local **direct seedlist fallback** in `connectDB`.
- Final queue: those tools live under **Completed** after successful assign + activation (indexable preserved).

## Open blockers

**None** for the Pending drain mission (`Pending=0`, `Progress=0`).
