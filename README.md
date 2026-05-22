# Bridge Transaction Monitor

Checks whether a supplied transaction hash is visible on a destination EVM chain and reports receipt status.

## Setup
Set `DESTINATION_RPC_URL` in `.env`.
```bash
npm start -- status 0xTransactionHash
```
This checks only the specified chain's RPC. It does not know the bridge provider's internal message status or guarantee finality.
