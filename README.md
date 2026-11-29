# Fachinformatiker Lernplattform

Interaktiver Lernassistent für die IHK-Prüfung zum **Fachinformatiker Systemintegration**.

Die App bündelt klassische FiSi-Rechenthemen, Netzwerktechnik, Linux- und Cloud-Grundlagen, kaufmännische Kalkulation sowie acht zusammenhängende AP2-Szenarien und einen SQL-Trainer in einer Oberfläche mit Schritt-für-Schritt-Lösungen und Fortschritts-Tracking.

🔗 **Live-URL**: https://fachinformatiker-lernplattform.vercel.app

Die [bisherige Adresse](https://ihk-study-trainer.vercel.app) bleibt ohne Weiterleitung erreichbar. Lokal gespeicherter Lernfortschritt und Browsereinstellungen bleiben an die jeweilige Adresse gebunden und werden nicht automatisch übertragen.

> Die AP2-Szenarien sind eigene Übungen mit Schwerpunkt Baden-Württemberg, keine Original-Prüfungsaufgaben und kein offiziell von der IHK bestätigtes Angebot.

> Das separate, KI-gestützte **SQL-Modul** erfordert eine Anmeldung. **AP2 Datenbankentwurf & SQL** ist dagegen auch als Gast nutzbar und benötigt keinen KI-Dienst.

## Highlights

- **30 Lernmodule** (29 ohne Anmeldung zugänglich + das separate SQL-Modul nach Anmeldung) für typische IHK-Themen
- **Generierte Einzelaufgaben und feste AP2-Szenarien** für Rechenwege, Planung und begründete Entscheidungen
- **Schritt-für-Schritt-Lösungen** für Rechen- und Verständnisaufgaben
- **Fortschritts-Tracking pro Modul** inklusive Genauigkeit und Lern-Streaks
- **„Gezielt üben“** mit freier Themenwahl, Erfolgsquote und Anzahl gewerteter Versuche **(nur nach Anmeldung)**
- **Anmeldung per persönlicher Account-ID** ohne E-Mail/Passwort-Flow
- **Responsive Lernoberfläche** mit fünf Themengruppen und System-/Hell-/Dunkelmodus
- **SQL im Browser** mit PGlite: feste AP2-Aufgaben sowie ein separates Modul mit KI-generierten Übungen

## Neuere Module & Erweiterungen

### Acht AP2-Szenarien

- **Netzwerkplanung** – Teilnetze und VLANs für Büro, Werkstatt und Gäste planen. Alternative gültige, ausreichend große und überlappungsfreie Aufteilungen werden akzeptiert; die Begründung der Verkehrsregeln bleibt Selbstbewertung.
- **Datenbankentwurf & SQL** – Geräte, Standorte und Wartungen modellieren, danach drei SQL-Aufgaben auf einem vorgegebenen Lehrschema lösen: geordnete Abfrage, Wartungsanzahl einschließlich Geräten ohne Wartungen und gezieltes UPDATE. Gleichwertige Lösungen werden anhand von zwei synthetischen Datensätzen und aufgabenspezifischen Ergebnis-/Änderungsregeln geprüft.
- **Projektplanung** – einen Backup-Rollout mit Abhängigkeiten, frühesten/spätesten Zeitpunkten, Gesamtpuffern und kritischen Vorgängen berechnen; anschließend die Auswirkung einer Verzögerung untersuchen.
- **Algorithmen** – vorgegebenen Pseudocode zur Speicherüberwachung von fünf Servern nachvollziehen: Zähler, geordnete Warnungen und einen Grenzfehler prüfen. Es wird kein eingegebener Programmcode ausgeführt.
- **Fehlersuche** – in einem synthetischen DNS-Vorfall belegte und unbelegte Aussagen unterscheiden, eine begrenzte Profilkorrektur und passende Verifikation auswählen. Fehlende Ping-Antworten allein beweisen keine allgemeine Unerreichbarkeit; es werden keine echten Netzwerkbefehle ausgeführt.
- **Wirtschaftlichkeit** – zwei fiktive Dateidienst-Angebote anhand fester Netto-Anfangs- und Monatskosten vergleichen: Gesamtkosten nach 36 Monaten und erster vollständig abgerechneter Monat mit strikt günstigeren Serverkosten. Exakte Cent-Prüfung; Betrieb, Wiederherstellung und Vertragsbedingungen bleiben Selbstbewertung. Das vereinfachte Kostenmodell ist ausdrücklich keine vollständige reale Betriebskostenanalyse.

- **Berechtigungen** – effektive Zugriffe aus überlappenden positiven Gruppengewährungen bestimmen und eine eng begrenzte Korrektur mit positiven und negativen Kontrollen planen. Vorgegebenes Lehrmodell ohne Vererbung oder ausdrückliche Verbote; keine echten Rechteänderungen. Freigabe und Rücknahme bleiben Selbstbewertung.

- **Datensicherung** – mögliches Datenverlustfenster und Ausfalldauer mit vorgegebenen RPO-/RTO-Zielen vergleichen; eine vollständige Voll-/Inkrementalkette zum neuesten rekonstruierbaren Datenstand wählen. Beide gültigen Alternativen werden akzeptiert. Betriebsfreigabe bleibt Selbstbewertung; es werden keine echten Wiederherstellungen ausgeführt.

Die objektiven Prüfungen liefern Rückmeldung; schriftliche Begründungen und Rubriken werden ausdrücklich selbst bewertet. Pro Durchlauf zählt nur der erste abgeschlossene objektive Check je Abschnitt bzw. SQL-Aufgabe: Netzwerkplanung einmal, Datenbank/SQL bis zu dreimal, Projektplanung, Algorithmen, Fehlersuche, Wirtschaftlichkeit, Datensicherung und Berechtigungen jeweils bis zu zweimal. Wiederholungen und Selbstbewertung vergeben keine zusätzlichen Punkte; eine vorher aufgedeckte Lösung macht den zugehörigen Teil ungewertet. Als Gast wird kein AP2-Fortschritt gespeichert. Sitzungseingaben werden nicht als Aufgabenentwurf gespeichert und gehen beim Verlassen verloren. Datenbank/SQL, Projektplanung, Algorithmen, Fehlersuche, Wirtschaftlichkeit, Datensicherung und Berechtigungen setzen den Durchlauf auch beim Anmelden oder Kontowechsel zurück. Projektplanung, Algorithmen, Fehlersuche, Wirtschaftlichkeit, Datensicherung und Berechtigungen zeigen dafür einen dauerhaften Hinweis; Datenbank/SQL zeigt den Hinweis zur Anmeldung nur im Gastmodus.

**AP2-Trainingslauf:** Ein kuratierter Durchgang verbindet Wirtschaftlichkeit, Fehlersuche und Datensicherung als drei unabhängige Szenarien. Antworten, Rückmeldungen, Lösungshinweise und Selbstbewertung bleiben beim Wechsel zwischen Aufgaben und Auswertung erhalten. Die Auswertung trennt unveränderliche Erstprüfungen, aktuelle Rückmeldungen und unbewertete Begründungen; gezielte Rücksprünge helfen beim Wiederholen. Es gibt keinen Timer und keinen Anspruch auf Gleichwertigkeit mit einer offiziellen Prüfung. Neuladen, Verlassen des Moduls sowie Anmelden oder Kontowechsel verwerfen den Sitzungsentwurf. Objektive Versuche zählen ausschließlich bei den ursprünglichen Themen, nie zusätzlich beim Trainingslauf. Als Gast bleibt alles ungespeichert.

Beim AP2-SQL-Training laufen Prüfungen in wegwerfbaren Browser-Datenbanken mit Worker-Abbruch und einer 30-Sekunden-Frist. Pausierte Browser können Timer verzögern; dies ist keine harte Echtzeit- oder Speichergrenze.

### Weitere Erweiterungen und Verbesserungen

- **RAID-Rechner** mit visueller Laufwerksdarstellung, Kapazität und Ausfallsicherheit
- **Subnetting-Visualisierung** nach der Prüfung oder beim Öffnen der Lösung sowie **OSI-Sortierübung** mit Tastaturbedienung
- Getrennte Vorwärts-, Rückwärts- und Differenzkalkulation
- Genauere Prüfung diskreter Zahlen und Netzwerkangaben, korrekt ausgerichtete Aggregationsnetze und SQL-Bewertung mit getrennten Testdatenbanken
- Verbesserte SQL-Fehlermeldungen, Schutz vor veralteten Fortschrittsantworten und zugängliche Rückmeldungen in den neuen Trainern

### Gespeicherte Subnetting-Fehler

Mit einem angemeldeten Konto können künftig falsch geprüfte normale Subnetting-Aufgaben für eine exakte, ungewertete Wiederholung synchronisiert werden. Bereits vorhandene Fortschrittszahlen enthalten keine wiederholbaren Aufgaben und werden nicht nachträglich übernommen. Die Wiederholung beginnt mit leeren Eingabefeldern; nur eine richtige Lösung ohne zuvor geöffnete Lösungshilfe setzt den synchronisierten Gelöst-Marker. Wiederholungen verändern weder Punkte noch Streak. Das Löschen der Fehlerliste entfernt sie für dieses Konto auf allen Geräten, nicht den normalen Fortschritt.

Gespeichert werden Aufgabenstellung, berechnete Musterlösungen und Lösungsschritte sowie Zeitpunkte und der erste selbstständig gelöste Status, aber keine eingegebenen Antworten oder Zugangscodes im Snapshot. Es gilt die bestehende Kontogrenze: Wer den Zugangscode kennt, kann diese Daten lesen. Höchstens 100 Aufgaben pro Konto sind für 90 Tage ab Erstellung verfügbar; abgelaufene Einträge werden beim Zugriff bereinigt, nicht durch Wiederholung verlängert. Gäste speichern keine Fehler. Ohne erreichbare Replay-Datenbank wird die Liste als nicht verfügbar angezeigt; es gibt keinen lokalen Replay-Ersatz und keine spätere Übernahme ausgelassener Fehler.

Für eine Einführung empfiehlt sich zuerst die geprüfte Datenbankmigration, danach das Frontend. Wird das Frontend zuerst bereitgestellt, bleibt die Fehlerliste bis zur Migration ausdrücklich nicht verfügbar. Bereitgestellter Code allein belegt keine aktive Synchronisation; Voraussetzungen, Datenschutz, Rücknahme und getrennte Abnahme stehen im [Datenbank-Runbook](database/README.md).

## Lernmodule

### 30 Lernmodule (29 direkt verfügbar + 1 nach Anmeldung)

Die Nummerierung dient als Lese-Reihenfolge; die Modul-Auswahl in der App ist anders angeordnet.

1. **Übertragungszeit** – Übertragungsdauer aus Datenmenge und Bandbreite berechnen
2. **Bildgröße** – Speicherbedarf unkomprimierter Bilder berechnen
3. **Bild-Transfer** – Bildgröße und Übertragungszeit in einer kombinierten Aufgabe lösen
4. **Overhead** – Protokoll-Overhead und effektive Datenmengen bestimmen
5. **Subnetting** – IPv4-Subnetze, Netzadressen und Host-Bereiche berechnen
6. **Einheiten** – dezimale und binäre Speichereinheiten sicher umrechnen (MB/MiB, GB/GiB)
7. **Binär** – Binär- und Dezimalwerte umwandeln
8. **Hexadezimal** – Hexadezimal- und Dezimalwerte umwandeln
9. **Hex/Binär** – Hexadezimal- und Binärwerte direkt umwandeln (ohne Dezimalumweg)
10. **Subnetzmaske** – CIDR-Präfixe in dotted-decimal Subnetzmasken übersetzen
11. **Aggregation** – Netze per Route Summarization zusammenfassen
12. **Ports** – Dienste, Portnummern und Protokolle korrekt zuordnen
13. **OSI-Modell** – Schichten, Aufgaben und Zuordnungen trainieren
14. **Kabel** – passende Kabeltypen anhand von Strecke, Geschwindigkeit und Umgebung wählen
15. **Linux** – Befehlsnamen und Shell-Operatoren zuordnen, mit gezielt hinterlegten Werkzeug-Alternativen und erklärendem Feedback. Die Übung vergleicht Befehlsformen; sie parst oder führt keine vollständigen Kommandozeilen aus.
16. **Cloud** – Cloud-Computing-Konzepte, Provider-Modelle und Sicherheitsgrundlagen wiederholen
17. **Differenzkalkulation** – Vorwärts- und marktpreisbasierte Rückwärtsrechnung gezielt vergleichen
18. **Vorwärtskalkulation** – vom Listeneinkaufspreis zum Bruttoverkaufspreis
19. **Rückwärtskalkulation** – vom Bruttoverkaufspreis zurück zum Listeneinkaufspreis
20. **RAID-Rechner** – Kapazität und Ausfallsicherheit von RAID-Verbünden
21. **AP2 Netzwerkplanung** – Teilnetze, VLANs und Verkehrsregeln
22. **AP2 Datenbankentwurf & SQL** – Modellierung und ausführbare SQL-Aufgaben
23. **AP2 Projektplanung** – Abhängigkeiten, Puffer und Verzögerungen
24. **AP2 Algorithmen** – Ablauf und Grenzfälle nachvollziehen
25. **AP2 Fehlersuche** – DNS-Evidenz, Korrektur und Verifikation
26. **AP2 Wirtschaftlichkeit** – IT-Kosten über einen festen Zeitraum und die Monatsgrenze vergleichen
27. **AP2 Datensicherung** – RPO/RTO und vollständige Wiederherstellungsketten
28. **AP2-Trainingslauf** – Wirtschaftlichkeit, Fehlersuche und Datensicherung mit gemeinsamer Auswertung
29. **AP2 Berechtigungen** – effektive Gruppenrechte, begrenzte Korrektur und geplante Kontrolle
30. **SQL** – KI-generierte SQL-Aufgaben lokal ausführen und validieren **(nur nach Anmeldung)**

Alte gemischte Kalkulationsversuche bleiben als **„Kalkulation (gemischter Altbestand)“** im Fortschritt und in den Gesamtsummen erhalten. Sie werden keinem der drei getrennten Angebote nachträglich zugerechnet und nicht über „Gezielt üben“ neu gestartet. Vorwärts- und Rückwärtsfortschritt behalten ihre bisherigen IDs; Differenzaufgaben starten mit einer eigenen Fortschritts-ID.

In den drei getrennten Kalkulationsmodulen werden alle abgefragten Geldbeträge **centgenau** bewertet. Jede Rechenzeile wird kaufmännisch auf zwei Nachkommastellen gerundet; mit diesem Centbetrag wird weitergerechnet. Dezimalkomma und -punkt sowie gleichwertige Schreibweisen sind erlaubt. Zusätzliche Bruchteile eines Cents werden bei der Prüfung nicht weggerundet. Messwert- und Schätztoleranzen anderer Aufgaben bleiben erhalten; gespeicherte frühere Versuche werden nicht nachträglich neu bewertet.

Im **RAID-Rechner** gilt für die theoretische nutzbare Kapazität eine exakte Prüfung nach dezimalen Einheiten: **1 GB = 10^9 Byte, 1 TB = 1000 GB = 10^12 Byte**. Gleichwertige Angaben wie 4 TB und 4000 GB werden akzeptiert, 3,9 TB oder 4096 GB bei gesuchten 4 TB dagegen nicht. Gemeint ist die Kapazität gleich großer Laufwerke vor Dateisystem-, Metadaten- und Formatierungsverlusten, ohne Hot Spares; diese Aufgabe verwendet keine 5%-Schätztoleranz. Die Frage zu garantiert tolerierten beliebigen Ausfällen bleibt unverändert.

## Gezieltes Üben und Fortschrittszahlen

**„Gezielt üben“** öffnet eine Auswahl, statt automatisch zum Thema mit den meisten bisherigen Fehlern zu wechseln. Angezeigt werden aktive Themen mit gespeicherten Versuchen, ihre Erfolgsquote und die Anzahl richtiger sowie gewerteter Versuche. Auch Themen mit 100 % bleiben auswählbar. Ohne passende Daten bleibt die normale Modulauswahl verfügbar. Die Gesamtsumme im Dashboard enthält zusätzlich den ruhenden Altbestand und kann deshalb größer sein als die Summe der hier aufgeführten Themen.

Die Auswahl verwendet den **gesamten gespeicherten Verlauf**. Themen mit **1–4 Versuchen** werden als „Wenige Versuche“ getrennt nach den Themen mit mindestens 5 Versuchen angezeigt. Innerhalb dieser Gruppen stehen niedrigere Erfolgsquoten zuerst. Die Grenze ist nur ein Hinweis auf eine kleine Datenbasis, kein statistischer Vertrauensnachweis. Weder viele Versuche noch eine hohe Quote belegen Prüfungsreife. Es gibt keine automatische Wiederholung bestimmter alter Fragen und kein Spaced Repetition.

**Gewertete Versuche sind keine Anzahl unterschiedlicher Aufgaben:**
- Einzelaufgaben zählen ihre gewertete Antwortprüfung.
- Das separate SQL-Modul zählt jede gewertete falsche Prüfung und die erste erfolgreiche Prüfung einer Übung. Technische Prüfungsfehler zählen nicht.
- AP2 zählt pro Durchlauf nur die erste gewertete objektive Prüfung je Abschnitt oder SQL-Aufgabe. Wiederholungen, Selbstbewertung und zuvor aufgedeckte Teile zählen nicht.
- Der AP2-Trainingslauf schreibt bei seinen ursprünglichen Themen, nicht zusätzlich beim Lauf. Die Zählweisen sind deshalb nicht direkt vergleichbar.

Gespeicherte Zähler, Bewertung und Aufgaben bleiben unverändert. Öffnen oder Schließen der Auswahl erhält die laufenden Eingaben; ein gewähltes Thema nutzt dieselbe Navigation und denselben Schutz beim Verlassen eines AP2-Trainingslaufs wie die normale Themenauswahl.

## UI & Lernerlebnis

- **Desktop**: kompakte Seitenleiste mit fünf aufklappbaren Themengruppen und eigener Verknüpfung zum AP2-Trainingslauf
- **Mobile**: volle Aufgabenbreite; „Aufgabe wechseln“ öffnet die Themenauswahl direkt auf der Seite
- **Darstellung**: System, Hell oder Dunkel; die Auswahl wird lokal gespeichert und gilt für Aufgaben, Tabellen, Dialoge und Diagramme. Navigation öffnen und Farbwechsel erhalten die laufenden Eingaben. Ein erneuter Klick auf die aktive Übung erzeugt keine neue Aufgabe.
- **Sitzungsschutz**: Beim Verlassen des AP2-Trainingslaufs über die Modulauswahl wird vor dem Verlust seiner Sitzungseingaben gewarnt. Neuladen und Kontowechsel behalten ihre bisherigen Reset-Regeln; keine neue Entwurfsspeicherung.
- **Direkte Nutzung**: über die Live-URL sofort testbar

Aktuell liegen im Repository keine gepflegten Produkt-Screenshots. Die **Live-Demo** ist daher die verlässlichste Vorschau auf den aktuellen UI-Stand.

## Tech Stack

- **Framework**: Next.js 16 + React 19
- **Sprache**: TypeScript
- **Styling**: Tailwind CSS
- **Animationen**: Framer Motion
- **Icons**: Lucide React
- **Persistenz / Auth**: Supabase (PostgreSQL)
- **SQL-Sandbox**: PGlite
- **KI für SQL-Übungen**: Groq über AI SDK
- **Testing**: Vitest + Testing Library
- **Deployment**: Vercel

## Lokale Entwicklung

```bash
# Repository klonen
git clone https://github.com/SweetSophia/fachinformatiker-lernplattform.git
cd fachinformatiker-lernplattform

# Dependencies installieren
npm ci

# Development Server starten
npm run dev
```

### Optionale Environment-Variablen (`.env.local`)

```bash
# Für Supabase-gestützte Anmeldung und Fortschritts-Speicherung
NEXT_PUBLIC_SUPABASE_URL=deine_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=dein_supabase_key

# Für das SQL-Modul (KI-Generierung der Aufgaben)
GROQ_API_KEY=dein_groq_api_key

# Rate-Limit für die SQL Server Action (empfohlen in Produktion).
# Ohne diese Vars läuft ein In-Memory-Limiter, der pro Vercel-Instance
# getrennt zählt — also nicht multi-instance-sicher.
UPSTASH_REDIS_REST_URL=https://...upstash.io
UPSTASH_REDIS_REST_TOKEN=dein_upstash_token

# Pepper fürs HMAC des accessHash vor dem Upstash-Identifer. Ohne diesen
# würde der Hash (und damit das Login-Credential) roh im Upstash-Keyspace
# und im Analytics-Dashboard landen. 32+ Bytes zufälliges base64 reichen.
# Rotation invalidiert nur die Rate-Limit-Buckets, NICHT die User-Accounts.
# Für die Rate-Limit-Prüfung in Production erforderlich.
RATE_LIMIT_PEPPER=hier_den_generierten_zufallswert_eintragen
```

Den Pepper separat mit `openssl rand -base64 32` erzeugen und den ausgegebenen Wert in `.env.local` eintragen. Shell-Ausdrücke werden in dieser Datei nicht als Befehle ausgeführt.

### Hinweise zur lokalen Nutzung

- **Ohne Supabase-Konfiguration** nutzt die App lokale Fallback-Speicherung für Fortschritt/Anmeldung. Neuer Fortschritt wird pro Account-ID getrennt gespeichert; Lesen und Schreiben benötigen HTTPS bzw. localhost (Web Crypto für den Account-Schlüssel); parallele Schreibzugriffe werden zusätzlich mit [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) koordiniert. Ohne diese API oder bei Speicherfehlern wird kein ungesicherter Schreibversuch verwendet; die App zeigt eine Fehlermeldung.
- Der alte lokale Schlüssel `ihk_progress` bleibt unverändert und keinem Account zugeordnet. Er wird weder automatisch übernommen noch gelöscht; neue Account-Zähler beginnen getrennt. Das betrifft nur den lokalen Fallback, nicht die Supabase-Speicherung.
- **Ohne `GROQ_API_KEY`** kann das separate SQL-Modul keine KI-Aufgaben erzeugen. Die acht festen AP2-Szenarien einschließlich ihrer SQL-Prüfungen benötigen diesen Schlüssel nicht.
- Die KI-Server-Action prüft Account-IDs über Supabase; lokaler Fallback allein ersetzt diese Prüfung nicht. Für KI-SQL sind daher auch eine eingerichtete Supabase-Datenbank und eine dort gültige Account-ID nötig.
- **Ohne Upstash-Env-Vars** läuft der Rate-Limiter In-Memory (nur für lokales Dev praktikabel; auf Vercel ist er dann nicht multi-instance-sicher und es erscheint eine Warnung im Log).
- **Ohne `RATE_LIMIT_PEPPER`** wirft der Rate-Limiter in Production einen Fehler, sobald eine SQL-Anfrage die Rate-Limit-Prüfung erreicht; im Dev wird `dev:<hash>` als Identifier verwendet (kollidiert nie mit Production-HMACs).
- Für Produktionsbetrieb sollten Supabase, Upstash und der Pepper korrekt eingerichtet sein.

## Datenbank-Setup

Für eine neue Supabase-Instanz enthält `database/schema.sql` die Tabellen und sechs `SECURITY DEFINER`-RPC-Funktionen. Row Level Security wird auf allen drei Tabellen aktiviert; separate Policies (`CREATE POLICY`) werden nicht angelegt. Die App greift über die RPC-Funktionen zu; direkter Tabellenzugriff ist für die normalen Clientrollen ohne Policies standardmäßig gesperrt. Das Schema nicht ungeprüft erneut auf eine bereits eingerichtete Datenbank anwenden. Die Tabellen sind:

- `users` – Benutzer mit `access_hash`
- `progress` – Fortschritt pro Modul
- `question_history` – Verlauf beantworteter Fragen

## Verifikation

```bash
npm test
# Nur die serverunabhängigen Skriptverträge (auch automatisch vor npm test):
npm run test:contracts
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

Die lokalen manuellen Linux-, Fairness- und Geldpräzisionsprüfungen starten gegen einen separaten Produktionsserver:

```bash
npm run build
npm start -- --port 3144
# In einem zweiten Terminal:
node scripts/check-linux-feedback.mjs
# Kabel-/RAID-Fairness und abhängige Auswahlfelder:
node scripts/check-fairness.mjs
# Geldpräzision im Browser (Skriptverträge benötigen keinen Server):
node scripts/check-money-precision.mjs
```

Sie verwenden Playwrights verwaltetes Chromium (bei Bedarf separat mit `npx playwright install chromium` installieren). Alternativ lässt sich ein vorhandener Browser mit `CHROMIUM_PATH=/pfad/zu/chromium` auswählen. `IHK_TEST_URL` überschreibt die lokale URL; für die Linux-Prüfung ändert `IHK_QA_OUTPUT` das Screenshot-Verzeichnis. Alle Guards akzeptieren nur lokale Ziele und blockieren Account-/Netzwerkschreibzugriffe.

Die AP2-Erweiterungen wurden mit Unit-/Komponententests, Seitenintegration sowie Desktop-/Mobile-Prüfungen eines lokalen Produktions-Builds geprüft. Das bestätigt keine durchgängige Prüfung der Live-Account-Persistenz; diese bleibt separat zu verifizieren. Browser-Fallback und Supabase-Speicherung sind unterschiedliche Betriebsarten.

## Projektstruktur

```text
├── database/
│   └── schema.sql                 # Supabase Schema
├── src/
│   ├── app/
│   │   ├── actions/               # Server Actions (z. B. SQL-Generierung)
│   │   ├── components/            # React Components
│   │   ├── lib/
│   │   │   ├── generators/        # Generatoren für Einzelaufgaben
│   │   │   ├── answerValidation.ts # Strukturierte Antwortvalidierung
│   │   │   ├── modules.ts          # Modulkatalog
│   │   │   ├── changelog.ts        # „Was ist neu?“
│   │   │   ├── databaseWorkerClient.ts # AP2-SQL-Prüfungen im Worker
│   │   │   ├── auth.ts            # Authentifizierung + Fortschritt
│   │   │   ├── moduleIds.ts       # Legacy/kanonische Modul-IDs
│   │   │   └── supabase.ts        # Supabase Client
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript Interfaces
│   │   ├── page.tsx               # Hauptseite
│   │   └── layout.tsx
│   └── ...
└── package.json
```

## Deployment

Vercel erstellt für Pull Requests eine Vorschau und nach Änderungen auf `main` automatisch das Produktions-Deployment. Änderungen über einen geprüften Pull Request integrieren; Vorschau und Produktionsstatus getrennt kontrollieren. Die Bereitstellung ersetzt keine Prüfung der externen Dienste oder der Live-Persistenz.

## Lizenz

MIT License - Feel free to use and modify!

![CodeRabbit Pull Request Reviews](https://img.shields.io/coderabbit/prs/github/SweetSophia/fachinformatiker-lernplattform?utm_source=oss&utm_medium=github&utm_campaign=SweetSophia%2Ffachinformatiker-lernplattform&labelColor=171717&color=FF570A&link=https%3A%2F%2Fcoderabbit.ai&label=CodeRabbit+Reviews)
