# BUG-001 - No cart refresh after connection healing

[← Back to Project README](README.md)

## Environment

- **Instance:** PROD-US
- **Date:** 2026-12-27
- **URL:** https://aldi.us/
- **Kind:** WebUI (WebUI|API|UX|SEC)
- **Severity:** Medium
- **Reproducibility:** Always
- **Priority:** TBD
- **Browser:** Chrome
- **Browser Version:** 1.2.3.4
- **OS Version:** Windows 11 build 1234

## Description

When the network connection is lost, the user opens the cart view panel and there are no items shown. But after restoration of the network connection the panel does not refresh, still displays a loading text instead of the possibly added items in the cart.

### Expected behavior

Needs to be discussed but from the UX point of view one needs to see the added items (or no items) in the cart after network connection restoration instead of the "Loading your cart" text.

## Steps to reproduce

1. Open a **Chrome/Chromium** web browser in an InPrivate window and navigate to [Aldi US Site](https://aldi.us/).
2. Answer the delivery option question by selecting the **"Delivery"** option and clicking the **"Confirm"** button.
3. Ensure you start with a clean state (no products on the shopping cart panel).
4. Search for `"bananas"` in the search bar and wait for the results to load.
5. Open **Chrome/Chromium DevTools** (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I`).
6. Navigate to the **Network** tab.
7. Click the throttling dropdown (labeled **"No throttling"** by default) and select **"Offline"**.
8. Click **"Add"** on the first item in the **"Results for ..."** section.
9. Click on the **"Shopping cart"** icon in the navigation bar.
10. Restore the online network state by selecting **"No throttling"** in the DevTools **Network** panel.

## Attachments

- Screenshot 1: <attached_image>
