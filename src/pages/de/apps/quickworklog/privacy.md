---
# プライバシーポリシー（要件 F-PG-12・BR-04）のドイツ語の版。日本語の版（src/pages/apps/quickworklog/privacy.md）が正（要件 C-03）。
# 日本語の版を直したら、同じ時期にこの版も直す
layout: ../../../../layouts/AppPage.astro
app: quickworklog
legal: true
title: Datenschutzerklärung
description: Wie QuickWorkLog Informationen verarbeitet, verwendet, speichert und löscht.
---

MeowScope (der „Betreiber“) legt für die Informationen, die in der App „QuickWorkLog“ (japanischer Name: サクッと勤怠; die „App“) verarbeitet werden, Folgendes fest.

## 1. Grundsätze

- Die App verwendet kein Konto, und der Betreiber betreibt keinen Server für die App
- Ihre Arbeitseinträge (Stempelzeiten, Tags, Tätigkeiten, Notizen, Stundensätze usw.) und Einstellungen werden nur auf Ihrem Gerät gespeichert. Der Betreiber erhält sie nie
- Für Werbung, Käufe und die Fehleranalyse werden die in Abschnitt 3 genannten Informationen an Google gesendet. Ihre Arbeitseinträge werden nicht gesendet

## 2. Auf Ihrem Gerät gespeicherte Informationen

| Art | Inhalt |
|---|---|
| Arbeitseinträge | Zeiten für Einstempeln, Pause, Unterbrechung und Ausstempeln, die Zeitzone beim Stempeln, reine Zeiteinträge, Notizen |
| Tags und Tätigkeiten | Name, Name des Auftraggebers, Farbe, Stundensatz, Währung, Sollstunden, Zeitraum, Notizen |
| Vorlagen und Einstellungen | Inhalt der Arbeitsvorlagen; Einstellungen für Rundung, Abrechnungsstichtag, Benachrichtigungen, Anzeige usw. |
| PIN der Sperre | In eine nicht umkehrbare Form (Hash) umgewandelt und im sicheren Speicher des Geräts abgelegt (durch den Android Keystore geschützt) |
| Kaufstatus | Ob Sie die Werbeentfernung gekauft haben (von Google Play bestätigt) |

## 3. An Dritte gesendete Informationen

| Empfänger | Gesendete Informationen | Zweck |
|---|---|---|
| Google LLC (Google AdMob, USA) | Werbe-ID, IP-Adresse, Geräteinformationen wie Gerätetyp und Betriebssystemversion, Informationen zu Anzeigen und Taps auf Werbung, Status Ihrer Werbe-Einwilligung | Werbung anzeigen und ihre Wirkung messen |
| Google LLC (Google Play, USA) | Informationen zum Kauf der Werbeentfernung | Kauf und Wiederherstellung des Kaufs. Zahlungsdaten verarbeitet Google Play; weder die App noch der Betreiber erhalten sie |
| Google LLC (Firebase Crashlytics, USA) | Berichte, wenn die App abstürzt oder ein Vorgang fehlschlägt: Art und Ort des Fehlers, Gerätetyp, Betriebssystem- und App-Version, Zeitpunkt, Protokoll der vorangegangenen Bedienung (nur Bildschirm, Art der Bedienung und Ergebnis) sowie eine Kennung, mit der Crashlytics Geräte unterscheidet | Fehler untersuchen und beheben. Arbeitseinträge, Notizen, Tag-Namen und Zeiten sind nicht enthalten |
| Google LLC (In-App-Bewertung von Google Play, USA) | Informationen, um den Bewertungsdialog anzuzeigen | Um eine Bewertung bitten. Das Ergebnis der Bewertung erfahren weder die App noch der Betreiber |

- Nach dem Kauf der Werbeentfernung wird keine Werbung mehr angezeigt. Beim Start der App kann jedoch weiterhin eine Verbindung aufgebaut werden, um die Werbe-Einwilligung zu prüfen und das Werbesystem vorzubereiten
- Nutzer im Europäischen Wirtschaftsraum (EWR), im Vereinigten Königreich und in der Schweiz werden beim ersten Start der App um ihre Einwilligung zur Nutzung von Informationen für Werbung gebeten. Sie können die Einwilligung jederzeit in den Einstellungen der App unter „Werbe-Einwilligung ändern“ ändern
- Die Werbe-ID können Sie in den Geräteeinstellungen (Google › „Werbung“) zurücksetzen oder löschen
- Wie die einzelnen Dienste Informationen verarbeiten, entnehmen Sie der [Datenschutzerklärung von Google](https://policies.google.com/privacy) und der Seite [Wie Google Daten von Websites und Apps von Partnern verwendet](https://policies.google.com/technologies/partner-sites)

## 4. Informationen, die Sie selbst weitergeben

Die folgenden Informationen werden nur dann, wenn Sie es auslösen, an das von Ihnen gewählte Ziel (E-Mail-App, Speicherort usw.) übergeben.

- CSV-Export und Export einer Sicherung (eine Sicherung kann mit einem Passwort verschlüsselt werden)
- Die E-Mail, die über „Feedback und Fehlermeldungen“ in den Einstellungen geöffnet wird: Zusätzlich zu Ihrem Text enthält sie Name und Version der App, die Betriebssystemversion des Geräts und die Anzeigesprache. Arbeitseinträge sind nicht enthalten

Wenn die Android-Sicherung in den Geräteeinstellungen eingeschaltet ist, werden die Daten der App (einschließlich der Arbeitseinträge) durch Android in Google Drive Ihres Google-Kontos gespeichert. Der Betreiber kann diese Daten nicht einsehen.

## 5. Verwendete Berechtigungen

| Berechtigung | Zweck |
|---|---|
| Internet | Werbung anzeigen, Käufe prüfen, Fehlerberichte senden |
| Benachrichtigungen | Den Arbeitsstatus anzeigen und an vergessenes Stempeln erinnern (nur wenn in den Einstellungen eingeschaltet) |
| Wecker und Erinnerungen | Erinnerungen an vergessenes Stempeln genau zur festgelegten Zeit anzeigen |
| Beim Gerätestart ausführen | Erinnerungen an vergessenes Stempeln auch nach einem Neustart des Geräts fortsetzen |
| Biometrie | Die Sperre mit Fingerabdruck oder Gesicht aufheben (nur wenn in den Einstellungen eingeschaltet) |

Standort, Kontakte, Kamera und Mikrofon werden nicht verwendet.

## 6. Speicherdauer und Löschung

- Die Informationen auf dem Gerät werden mit „Alle Daten löschen“ in den Einstellungen der App oder durch Deinstallieren der App gelöscht. In der Android-Sicherung in Google Drive können die Daten von vor dem Löschen verbleiben, bis sie das nächste Mal überschrieben werden
- Der Kauf der Werbeentfernung bleibt bei Google Play gespeichert
- An Dritte gesendete Informationen werden für die von dem jeweiligen Dienst festgelegte Dauer gespeichert
- Anfrage-E-Mails werden so lange gespeichert, wie es für die Bearbeitung nötig ist

## 7. Umgang mit Anfrage-E-Mails

E-Mail-Adresse und Inhalt einer Anfrage werden nur zur Beantwortung der Anfrage verwendet. Empfang und Weiterleitung der E-Mails übernimmt Cloudflare, Inc. (USA), den Versand der Antworten Resend, Inc. (USA).

## 8. Weitergabe an Dritte

Außer in gesetzlich vorgesehenen Fällen gibt der Betreiber die von ihm erhaltenen Informationen (Anfragen) nicht ohne Ihre Einwilligung an Dritte weiter. Die Informationen aus Abschnitt 3 empfangen die in die App eingebundenen Google-Dienste direkt.

## 9. Ihre Rechte

Sie können für Ihre Informationen, die beim Betreiber vorliegen (Anfragen), Auskunft, Berichtigung, Löschung und Einschränkung der Verwendung verlangen. Wenden Sie sich dazu an die unten genannte Kontaktadresse. Wir antworten, nachdem wir Ihre Identität geprüft haben. Für Informationen, die an Google-Dienste gesendet wurden, beachten Sie bitte die in der Datenschutzerklärung von Google beschriebenen Verfahren.

Nutzer im Europäischen Wirtschaftsraum (EWR) und im Vereinigten Königreich haben nach der Datenschutz-Grundverordnung (DSGVO) zusätzlich das Recht auf Datenübertragbarkeit, das Recht auf Widerspruch gegen die Verarbeitung, das Recht auf Widerruf der Einwilligung sowie das Recht, sich bei der Aufsichtsbehörde ihres Landes zu beschweren. Rechtsgrundlage der Verarbeitung ist bei der Nutzung von Informationen für Werbung Ihre Einwilligung, bei der Fehleranalyse das berechtigte Interesse des Betreibers an einem stabilen Angebot der App und bei Käufen die Erfüllung des Vertrags mit Ihnen.

## 10. Kinder

Die App richtet sich nicht an Kinder unter 13 Jahren.

## 11. Änderungen dieser Erklärung

Wenn sich die von der App verarbeiteten Informationen oder deren Verwendung ändern, passen wir diese Erklärung an und informieren auf dieser Seite darüber.

## 12. Kontakt

Betreiber: MeowScope ([Über den Betreiber](/de/about/))

[support@meowscope.dev](mailto:support@meowscope.dev) (bitte beginnen Sie den Betreff mit „[QuickWorkLog]“)

Erlassen am: 7. Dezember 2026
