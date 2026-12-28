# Europe Airport Taxi production deployment

**Merging to main starts a live release.** Keep this change unmerged until the owner approves the production rollout. Manual dispatch is restricted to the current main commit. Never rerun an old workflow revision that targets the temporary hostname.

## Preflight

1. In hPanel select europeairporttaxi.com. Check the last completed deployment and record its UUID, commit and settings. Confirm a usable source ZIP and a separate download of public_html/.htaccess are held outside the repository. Check Backups → Restore and download. A scheduled backup can predate the latest release or domain change.
2. Verify the production file points to the domain’s hbuilds/current/nodejs, Node 22 and server/index.mjs. Keep the existing restart directory, preload, environment and X-Robots-Tag noindex, nofollow. Confirm NITRO_PRESET is still configured for node-server. Do not log credentials or edit the hosting environment.
3. Verify the Node 22 production build from the extracted source ZIP produces .output/server/index.mjs. The packaging step selects tracked application files only. If build inputs change, update and retest the archive selection.
4. Review the changes against the approved application revision. Check the live homepage and six airport pages before release. Stop if the domain, runtime, recovery copies or headers differ.

## Release behaviour

The workflow archives the triggering commit, checks ZIP integrity and the manifest, then verifies HTTPS, HTTP 200, canonical links and robots headers before requesting upload credentials. It uploads only the commit-specific source ZIP. Hostinger builds Nitro with npm and manages Passenger. The workflow neither supplies nor uploads an .htaccess file. Hostinger documents persistence of custom directives when the app does not supply a replacement in its [Node.js guide](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).

After a completed build, all seven URLs must pass again. Each airport must also have the redesigned heading and robots metadata. A failed verification reports a failure, **without automatically undoing a release**. Verify the deployed SHA in hPanel, compare the production file to the saved copy and check images, navigation, fleet and planner preview. Keep indexing disabled pending separate SEO approval.

## Recovery

- If the job stopped before a build, verify the active deployment before taking any recovery action.
- For a changed or unhealthy release, select the recorded known-good deployment in hPanel. Use [Redeploy](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/) with the corresponding previous files only if the selected release matches the recorded commit. Otherwise upload the saved known-good source ZIP through the same Node.js app. Do not reuse a failed upload or change runtime settings.
- If Passenger routing or the robots header changed, compare the current file against the saved production copy. Restore only the verified production file if necessary under rollback authorization. Never copy the temporary template or restore the entire hosting account over other sites.
- Recheck the seven HTTPS responses, headers, canonical URLs and the expected content of the rollback revision. The pre-Heathrow release intentionally fails the new Heathrow heading assertion, so use the **before** checks on that revision. Verify images, navigation and the demo planner. Keep DNS and credentials unchanged.
