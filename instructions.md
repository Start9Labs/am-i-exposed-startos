# Am I Exposed?

## Documentation

- [Am I Exposed? docs](https://github.com/Copexit/am-i-exposed/tree/main/docs) — upstream documentation for the privacy and exposure analysis tool.

## What you get on StartOS

- A **Web UI** that analyzes how exposed your on-chain Bitcoin activity is — address clustering, transaction graph hints, and the heuristics chain analysis companies use.
- A bundled Tor proxy that lets the analyzer reach external services over Tor.

## Getting set up

Am I Exposed? requires two dependencies — install and start each before launching:

1. Install and start the **Mempool** package. The analyzer talks to it for on-chain data.
2. Install and start the **Tor** package, used by the bundled proxy to fetch external lookups privately.
3. Start Am I Exposed? and open the **Web UI** to start analyzing.

## Using Am I Exposed?

### Web UI

Paste an address, xpub, descriptor or transaction id into the scanner to see what an outside observer could infer about it. You can also analyze a PSBT or signed transaction before sending it. Explore the transaction flow and graph, or use wallet scans for coin selection advice and BIP329 labels. Saving a wallet in your browser is optional.

For a supported single-signature wallet, choose **Create transaction** in the Coin Selection Advisor. Review the plan, export a PSBT as an animated QR code, file, or copied text, then sign it in a compatible wallet. Import the signed PSBT and the app checks that it matches the plan before offering to broadcast.

The app detects the network of your Mempool service: mainnet, signet and testnet4 are supported. Testnet3 and regtest are reported as unsupported. Manual broadcasts go through your Mempool; analysis alone does not broadcast anything.

Use **Wallets → Connect a wallet** to import a watch-only wallet from an export file or animated QR code. A supported single-signature wallet can show its next unused address under **Receive**.

**Payjoin receiving** is experimental; try it on testnet4 or signet first. The browser contacts a third-party relay without using the bundled Tor proxy and may fetch directory keys from GitHub. Keep the wallet open while receiving. If Payjoin cannot complete after the app validates the sender’s payment, the app can broadcast the sender’s original transaction through your Mempool without a separate broadcast confirmation.

Results that link to **View on local mempool** open your own Mempool service — using its public address if you have one set up, otherwise its `.local` address (reachable from your home network).

The **Observatory** opens on an overview of its tabs: Whirlpool activity, WabiSabi coordinator statistics and a live flow map, weekly Payjoin v2 usage reported by public relays, and P2P market offers from RoboSats, Mostro and HodlHodl. Its data is fetched from external sources through Tor. Links to those sources open outside the app.

Chainalysis checks and opt-in CoinJoin service checks also use Tor and fail if Tor is unavailable. Service checks send transaction IDs to the selected external services through Tor.

### Browser data and backups

Analysis settings, bookmarks, saved graphs, wallets and labels stay in your browser and are not included in the service backup. In the app's settings, use **Workspace → Export** to save a separate browser-data backup, choosing whether to include wallet bookmarks, saved wallet scans and settings. Use **Import** to restore it. Password protection is enabled by default; keep the password safe, as it cannot be recovered.

When you choose to keep a wallet in the connection wizard, password encryption is selected by default. Manage it under **Lock saved wallets with a password** in Workspace settings. The lock protects saved wallet data, not all browser data or the device itself. Open the app through trusted HTTPS for encrypted backups and wallet locking; these features require a secure browser context.
