# Privacy Policy for Watt Now

**Effective date:** 19 December 2026

Watt Now is an Android app that helps you track your home electricity use and estimate your
bill. This policy explains what the app stores, where it stores it, and what leaves your phone.

## Summary

- Watt Now has no account, no server, no ads and no analytics of its own.
- Your readings, bills and settings are stored only on your phone.
- We, the developers, never receive your data.
- The app reads your meter's numbers on the phone. Meter photos are not saved or uploaded.
- One part of the app comes from Google (ML Kit text recognition). It may send Google
  anonymous technical diagnostics, such as how long text recognition took. This is described
  under "Google ML Kit" below.

## What the app stores on your phone

The app stores the following in its private storage on your phone. Other apps cannot read it.

- **Meter readings:** the kWh value, date and time, and how it was entered (camera, typed or
  from a bill). If you add them, it also stores a note and the time-of-day readings.
- **Official bills you record:** the reading date, meter reading, units billed and amount.
- **Settings:** for example your reminder time, tariff category, phase and billing cycle start.
- **Tariff rates you add or edit.**

None of this is sent to us or to anyone else by the app.

## Permissions

- **Camera:** used to photograph the meter display so the app can read the number. It is used
  only when you open the capture screen. The photo is used to read the number and is then
  discarded. It is never saved.
- **Notifications:** used for the daily reminder to read your meter. You can turn the reminder
  off or deny the permission.
- **Run at startup, wake lock, foreground service:** used by Android's WorkManager so the daily
  reminder still works after the phone restarts.
- **Choosing a photo from your gallery:** the app uses Android's photo picker. The app sees only
  the photo you choose, and not the rest of your gallery.
- **Internet and network state:** the app's own features do not use the internet. These
  permissions are added by Google libraries included in the app (ML Kit and WorkManager). See
  below.

## Google ML Kit

Watt Now uses Google ML Kit text recognition to read the numbers on your meter. The
recognition model is built into the app and runs on your phone.

According to Google's
[ML Kit data disclosure](https://developers.google.com/ml-kit/android-data-disclosure), ML Kit
may send Google technical information such as:

- device information, for example manufacturer, model and Android version
- the app's package name and version
- performance metrics, for example how long recognition took
- API configuration, for example image format and size, and error codes

Google uses this for diagnostics and usage analytics. Google says the data is encrypted in
transit, is not passed to third parties, and uses identifiers that are not intended to identify
you or your device. This information does not include your readings, bills or settings.

## Backup

Android may include Watt Now's data in your Google backup if you have turned on backup in your
phone's settings. Google manages this backup under your Google account. You control it in your
phone's settings.

## Export and import

You can export your readings as a CSV file. The file is saved only where you choose, using
Android's file picker. After that, it is your file, and the app does not send it anywhere. Import
reads only the file you choose.

## Filling in tariff rates with an AI assistant

The tariff editor can create a prompt that you copy into an AI assistant of your choice. The app
does not send this prompt itself. You copy and paste it yourself. The prompt contains tariff
information only, not your readings or bills. Whatever you paste into another service is
governed by that service's privacy policy.

## Deleting your data

You can delete individual readings and bills in the app, or every reading before a date you
choose. To delete everything, clear the app's storage in Android settings or uninstall the app.
Your data is then removed from your phone. A copy may stay in your Google backup until Google
replaces or removes it.

## Children

Watt Now is not directed at children. It does not knowingly collect any personal information
from anyone.

## Not affiliated with any electricity provider

Watt Now is an independent app. It is not affiliated with, endorsed by or connected to any
electricity provider or regulator. Bill amounts are estimates. Your official bill is the one
your provider issues.

## Changes to this policy

If this policy changes, the new version will be published at this page with a new effective
date. If a change affects what data leaves your phone, it will also be noted in the app's
release notes.

## Contact

Questions about this policy: [helloadityavishnu@yahoo.com](mailto:helloadityavishnu@yahoo.com)
