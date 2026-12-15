# Checkpoint release checks

1. Build and run the regression checks in README.md. Test with fresh coordinator, station and visitor profiles. Keep test credentials outside source control.
2. Confirm anonymous admin calls fail. Sign in and pair each display separately. Four different daily codes must appear. Reload, check the displayed date and verify one station cannot request another code.
3. Test the two roles in both languages. On widths 360, 390, 768 and 1366, check orbit, zoom, pan, reset, picking, route changes and the 2D list. Disable WebGL and retest. In demo mode close a stop and update bilingual notes. Confirm it drops from the open route without awarding credit. Restore availability.
4. At each stop try a wrong answer and retry. Reject a scan before learning, an incorrect code and a code from another station. Test denial of camera permission, typed entry, QR links and camera decoding. Repeat scans and switch roles after earning stamps. Refresh and verify the passport and next stop.
5. Expect no reward before four verified visits. At 400 XP inspect and claim the reward. Concurrent claims must yield one success. Reload and reset. The previous claim must remain recorded. Check expiry and midnight rollover with the server tests.
6. Check direct links, invalid IDs and share fallback. Confirm the public QR opens the website only. Mask all live codes in presentation screenshots. Browser tests do not replace a local pilot with actual devices, confirmed access and an independent visitor.
