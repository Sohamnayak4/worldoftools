import type { LocaleContent } from "../types";

const content: LocaleContent = {
  home: {
    title: "worldof.tools: kostenlose Dateiwerkzeuge, die in deinem Browser laufen",
    metaDescription:
      "Kostenlose Werkzeuge zum Komprimieren, Umwandeln und Verkleinern von Videos, Bildern, Audios und PDFs. Alles läuft in deinem Browser. Deine Dateien verlassen dein Gerät nie.",
    h1: "Kostenlose Dateiwerkzeuge, die in deinem Browser laufen",
    intro:
      "Komprimiere, wandle um und bearbeite Videos, Audios, Bilder und PDFs. Ohne Konto, und deine Dateien verlassen dein Gerät nie.",
  },
  tools: [
    {
      slug: "compress-pdf",
      localSlug: "pdf-verkleinern",
      primaryKeyword: "pdf verkleinern",
      secondaryKeywords: [
        "pdf komprimieren",
        "gescanntes pdf verkleinern",
        "pdf kleiner machen",
        "pdf für email verkleinern",
      ],
      title: "PDF verkleinern online, kostenlos und ohne Upload",
      h1: "PDF verkleinern",
      blurb: "Am besten für Scans und PDFs mit vielen Fotos",
      metaDescription:
        "PDF verkleinern in deinem Browser, indem jede Seite als kleineres Bild gespeichert wird. Ideal für Scans. Nichts wird hochgeladen, und die Größe wird geprüft.",
      shortAnswer:
        "PDF verkleinern geht so: Wähle die Datei, stelle Leicht, Mittel oder Stark ein und drücke auf PDF komprimieren. Jede Seite wird als JPEG-Bild mit geringerer Auflösung gespeichert, was Scans stark verkleinert. Der Text wird dabei Teil des Bildes und lässt sich danach nicht mehr markieren.",
      actionLabel: "PDF komprimieren",
      howItWorks: [
        "Wähle die PDF-Datei. PDF.js öffnet sie in deinem Browser.",
        "Wähle eine Stufe. Mittel mit 110 DPI ist voreingestellt. Damit lässt sich ein gescanntes PDF verkleinern und bleibt trotzdem gut lesbar.",
        "Beim PDF komprimieren zeichnet das Tool jede Seite als JPEG-Bild und baut ein neues PDF mit denselben Seitengrößen.",
        "Wenn das Ergebnis nicht kleiner ist, etwa bei einem PDF aus fast nur Text, zeigt das Tool das an und es wird nichts gespeichert.",
        "Lade das kleinere PDF herunter, zum Beispiel für den E-Mail-Versand.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Methode", value: "Jede Seite wird als JPEG-Bild in der gewählten Auflösung neu gezeichnet" },
        { label: "Stufen", value: "Leicht 150 DPI, Mittel 110 DPI, Stark 72 DPI" },
        { label: "Am besten für", value: "Gescannte Dokumente und PDFs mit vielen Fotos" },
        { label: "Text", value: "Wird Teil des Bildes und lässt sich danach nicht mehr markieren, suchen oder kopieren" },
        { label: "Seitenlimit", value: "Bis zu 300 Seiten auf einmal" },
        { label: "Maximale Dateigröße", value: "200 MB pro Datei auf einem Computer, 100 MB pro Datei auf einem Handy" },
        { label: "Browser", value: "Aktuelle Versionen von Chrome, Edge, Firefox und Safari" },
      ],
      faqs: [
        {
          q: "Wie mache ich ein PDF für E-Mails kleiner?",
          a: "Wähle es hier aus und drücke auf PDF komprimieren. Bei Scans liegt die Datei mit Mittel meist deutlich unter 25 MB. Vergleiche die Größe danach mit dem Limit deines E-Mail-Anbieters.",
        },
        {
          q: "Warum kann ich nach dem Komprimieren keinen Text markieren?",
          a: "Jede Seite wird als Bild gespeichert. Genau das macht Scans viel kleiner. Behalte das Original, wenn du Text kopieren musst.",
        },
        {
          q: "Warum ist mein PDF nicht kleiner geworden?",
          a: "PDFs aus fast reinem Text sind schon kompakt. Wenn man sie in Bilder umwandelt, werden sie größer. Deshalb stoppt das Tool und sagt dir Bescheid.",
        },
        {
          q: "Wird mein PDF zum Komprimieren hochgeladen?",
          a: "Nein. Die Seiten werden in deinem Browser gezeichnet und gespeichert, die Datei bleibt also auf deinem Gerät.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 200 MB", detail: "Auf einem Computer" },
        { title: "Kleineres PDF raus", detail: "Seiten als Bilder gespeichert" },
      ],
      options: {
        level: {
          label: "Komprimierung",
          choices: {
            light: "Leicht: 150 DPI, beste Qualität",
            medium: "Mittel: 110 DPI, ausgewogen",
            strong: "Stark: 72 DPI, kleinste Datei",
          },
        },
      },
    },
    {
      slug: "merge-pdf",
      localSlug: "pdf-zusammenfuegen",
      primaryKeyword: "pdf zusammenfügen",
      secondaryKeywords: [
        "pdf dateien zusammenführen",
        "pdf dateien zusammenfügen",
        "pdfs in einer reihenfolge zusammenfügen",
        "zwei pdf zu einer datei machen",
      ],
      title: "PDF zusammenfügen online, kostenlos und ohne Upload",
      h1: "PDF zusammenfügen",
      blurb: "Bis zu 50 PDFs in deiner Reihenfolge, als merged.pdf",
      metaDescription:
        "PDF zusammenfügen in der Reihenfolge, die du festlegst. Wähle bis zu 50 PDFs und lade merged.pdf herunter. Läuft in deinem Browser, ohne Upload.",
      shortAnswer:
        "PDF zusammenfügen geht so: Wähle zwei oder mehr PDF-Dateien, ordne sie in der richtigen Reihenfolge und drücke auf PDFs zusammenfügen. Danach lädst du merged.pdf herunter.",
      actionLabel: "PDFs zusammenfügen",
      howItWorks: [
        "Wähle zwei oder mehr PDF-Dateien, bis zu 50 insgesamt. Sie erscheinen in einer Liste.",
        "Mit Nach oben und Nach unten legst du die Reihenfolge fest. Mit Entfernen wirfst du eine Datei aus der Liste.",
        "Drücke auf Weitere Dateien hinzufügen, wenn du noch ein PDF brauchst.",
        "Drücke auf PDFs zusammenfügen. Die Seiten werden in der Reihenfolge der Liste verbunden.",
        "Lade merged.pdf herunter.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Eingabe", value: "Zwei oder mehr PDFs, bis zu 50" },
        { label: "Ausgabe", value: "Ein PDF namens merged.pdf" },
        { label: "Qualität", value: "Seiten werden unverändert kopiert, nicht neu gezeichnet. Text bleibt markierbar und die Qualität ändert sich nicht" },
        { label: "Nicht erhalten", value: "Lesezeichen. Ausfüllbare Formularfelder funktionieren in der zusammengefügten Datei möglicherweise nicht" },
        { label: "Gesperrte Dateien", value: "Ein passwortgeschütztes PDF muss vor dem Zusammenfügen entsperrt werden. Das Tool sagt dir, welche Datei gesperrt ist" },
        { label: "Maximale Dateigröße", value: "200 MB pro Datei auf einem Computer, 100 MB pro Datei auf einem Handy" },
        { label: "Browser", value: "Aktuelle Versionen von Chrome, Edge, Firefox und Safari" },
      ],
      faqs: [
        {
          q: "Wie füge ich zwei PDF-Dateien zu einer zusammen?",
          a: "Wähle beide PDFs aus, ordne sie mit Nach oben und Nach unten und drücke auf PDFs zusammenfügen. Du lädst eine Datei namens merged.pdf herunter.",
        },
        {
          q: "Verschlechtert das Zusammenfügen von PDFs die Qualität?",
          a: "Nein. Die Seiten werden unverändert kopiert statt neu gezeichnet. Der Text bleibt markierbar und die Qualität ändert sich nicht.",
        },
        {
          q: "Kann ich die Reihenfolge der Seiten ändern?",
          a: "Ja. Die Seiten werden in der Reihenfolge der Liste zusammengefügt. Mit Nach oben und Nach unten verschiebst du eine Datei vor oder hinter eine andere.",
        },
        {
          q: "Warum lässt sich mein PDF nicht zusammenfügen?",
          a: "Ein passwortgeschütztes PDF muss vor dem Zusammenfügen entsperrt werden. Das Tool sagt dir, welche Datei gesperrt ist.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 200 MB", detail: "Pro Datei, auf einem Computer" },
        { title: "Eine PDF-Datei raus", detail: "Seiten unverändert kopiert" },
      ],
    },
    {
      slug: "pdf-to-jpg",
      localSlug: "pdf-in-jpg",
      primaryKeyword: "pdf in jpg",
      secondaryKeywords: [
        "pdf in bild umwandeln",
        "pdf seiten in bilder umwandeln",
        "pdf als jpeg speichern",
        "pdf seite in jpeg",
      ],
      title: "PDF in JPG umwandeln online, kostenlos und ohne Upload",
      h1: "PDF in JPG umwandeln",
      blurb: "72, 150 oder 300 DPI, bis zu 100 Seiten auf einmal",
      metaDescription:
        "PDF in JPG umwandeln, ein Bild pro Seite, mit 72, 150 oder 300 DPI. Bis zu 100 Seiten auf einmal. Läuft in deinem Browser, nichts wird hochgeladen.",
      shortAnswer:
        "PDF in JPG umwandeln geht so: Wähle die Datei, stelle 72, 150 oder 300 DPI ein und drücke auf In JPG umwandeln. So speicherst du ein PDF als JPEG oder machst aus jeder Seite ein Bild.",
      actionLabel: "In JPG umwandeln",
      howItWorks: [
        "Wähle ein PDF. PDF.js, der PDF-Reader von Mozilla, öffnet es in deinem Browser.",
        "Wähle eine Auflösung: 72 DPI für eine kleine Datei, 150 DPI für scharf auf dem Bildschirm oder 300 DPI zum Drucken.",
        "Lass das Feld Seiten leer für alle Seiten, oder gib Seiten wie 1-3, 5 ein.",
        "Um PDF-Seiten in Bilder umzuwandeln, drücke auf In JPG umwandeln. Ein Ergebnis mit einer Seite lädst du als JPG herunter, bei mehreren Seiten als eine ZIP-Datei.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Auflösung", value: "72 DPI für eine kleine Datei, 150 DPI für scharf auf dem Bildschirm (voreingestellt) oder 300 DPI zum Drucken" },
        { label: "Ausgabe", value: "Eine JPG-Datei bei einem Ergebnis mit einer Seite, sonst eine ZIP-Datei mit Namen wie page-001.jpg" },
        { label: "Seitenlimit", value: "Bis zu 100 Seiten auf einmal" },
        { label: "Hintergrund", value: "Seiten bekommen einen weißen Hintergrund, JPGs werden mit Qualität 90 gespeichert" },
        { label: "Große Seiten", value: "Sehr große Seiten werden verkleinert, damit sie unter etwa 16 Millionen Pixel bleiben" },
        { label: "Text", value: "Text im JPG ist Teil des Bildes und lässt sich danach nicht markieren oder suchen" },
        { label: "Passwörter", value: "Passwortgeschützte PDFs werden nicht unterstützt" },
        { label: "Maximale Dateigröße", value: "200 MB pro Datei auf einem Computer, 100 MB pro Datei auf einem Handy" },
        { label: "Browser", value: "Aktuelle Versionen von Chrome, Edge, Firefox und Safari" },
      ],
      faqs: [
        {
          q: "Welche Auflösung soll ich bei PDF in JPG wählen?",
          a: "Nimm 150 DPI für die meisten Seiten, denn das sieht auf dem Bildschirm scharf aus. Wähle 300 DPI, wenn du das JPG drucken willst, oder 72 DPI, wenn die Dateigröße wichtiger ist.",
        },
        {
          q: "Wie wandle ich nur einige Seiten von PDF in JPG um?",
          a: "Gib die Seiten im Feld Seiten ein, zum Beispiel 1-3, 5. Lass es leer, um alle Seiten umzuwandeln.",
        },
        {
          q: "Kann ich ein passwortgeschütztes PDF in JPG umwandeln?",
          a: "Nein. Passwortgeschützte PDFs werden nicht unterstützt.",
        },
        {
          q: "Kann ich den Text im JPG noch markieren?",
          a: "Nein. Der Text im JPG ist Teil des Bildes, deshalb lässt er sich nicht markieren oder suchen.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 200 MB", detail: "Auf einem Computer" },
        { title: "JPG oder ZIP raus", detail: "Ein Bild pro Seite" },
      ],
      options: {
        dpi: {
          label: "Auflösung",
          choices: {
            "72": "72 DPI, kleine Datei",
            "150": "150 DPI, scharf auf dem Bildschirm",
            "300": "300 DPI, zum Drucken",
          },
        },
        pages: {
          label: "Seiten",
          hint: "Leer lassen für alle Seiten, oder Seiten wie 1-3, 5 eingeben.",
          placeholder: "Alle Seiten",
        },
      },
    },
    {
      slug: "image-to-pdf",
      localSlug: "bild-in-pdf",
      primaryKeyword: "bild in pdf",
      secondaryKeywords: [
        "jpg in pdf",
        "foto in pdf umwandeln",
        "bilder zu pdf kombinieren",
        "png in pdf",
      ],
      title: "Bild in PDF umwandeln online, ohne Upload",
      h1: "Bild in PDF umwandeln",
      blurb: "Ein Bild pro Seite, auf A4, US Letter oder Bildgröße",
      metaDescription:
        "Bild in PDF umwandeln, ein Bild pro Seite. Lege die Reihenfolge fest und wähle A4, US Letter oder die Form des Bildes. Läuft in deinem Browser, ohne Upload.",
      shortAnswer:
        "Bild in PDF umwandeln geht so: Wähle ein oder mehrere Bilder, ordne ihre Reihenfolge und drücke auf PDF erstellen. Auch JPG in PDF und mehrere Fotos in PDF funktionieren, und jedes Bild wird in deinem Browser zu einer Seite.",
      actionLabel: "PDF erstellen",
      howItWorks: [
        "Wähle ein Bild oder mehrere Bilder, um sie zu einem PDF zu kombinieren. Sie erscheinen in einer Liste.",
        "Mit Nach oben und Nach unten legst du die Seitenreihenfolge fest. Mit Entfernen wirfst du ein Bild aus der Liste.",
        "Füge bei Bedarf weitere Dateien über die Schaltfläche Weitere Dateien hinzufügen hinzu.",
        "Wähle die Seitengröße: die Form des Bildes, A4 oder US Letter.",
        "Drücke auf PDF erstellen und lade die Datei herunter.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Eingabe", value: "JPG, PNG, WebP, HEIC und andere gängige Bildformate" },
        { label: "Ausgabe", value: "Ein PDF mit einem Bild pro Seite" },
        { label: "Seitengröße", value: "Gleiche Form wie jedes Bild, A4 oder US Letter" },
        { label: "Seitenlayout", value: "Auf A4 und US Letter wird das Bild mit Rand zentriert. Breite Bilder drehen die Seite quer" },
        { label: "Bildqualität", value: "Bilder werden als JPG mit Qualität 90 gespeichert. Sehr große Bilder werden auf 3000 Pixel an der langen Seite verkleinert" },
        { label: "Limit", value: "Bis zu 50 Bilder, je 50 MB auf einem Computer und je 30 MB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 69, Firefox ab Version 105, Safari ab Version 16.4" },
      ],
      faqs: [
        {
          q: "Wie lege ich mehrere Bilder in ein PDF?",
          a: "Wähle die Bilder gemeinsam aus und ordne sie mit Nach oben und Nach unten. Drücke auf PDF erstellen, dann wird jedes Bild in der angezeigten Reihenfolge zu einer Seite.",
        },
        {
          q: "Kann ich die Seitengröße ändern?",
          a: "Ja. Wähle die Form des Bildes, A4 oder US Letter. Auf A4 und US Letter wird das Bild mit Rand zentriert.",
        },
        {
          q: "Wie viele Bilder kann ich hinzufügen?",
          a: "Bis zu 50 Bilder. Jedes Bild darf auf einem Computer bis zu 50 MB und auf einem Handy bis zu 30 MB groß sein.",
        },
        {
          q: "Verliert das PDF an Bildqualität?",
          a: "Bilder werden im PDF als JPG mit Qualität 90 gespeichert. Sehr große Bilder werden vorher auf 3000 Pixel an der langen Seite verkleinert.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 50 MB", detail: "Pro Datei, auf einem Computer" },
        { title: "PDF raus", detail: "Ein Bild pro Seite" },
      ],
      options: {
        page: {
          label: "Seitengröße",
          choices: {
            fit: "Gleiche Form wie jedes Bild",
            a4: "A4",
            letter: "US Letter",
          },
        },
      },
    },
    {
      slug: "compress-image",
      localSlug: "bild-komprimieren",
      primaryKeyword: "bild komprimieren",
      secondaryKeywords: [
        "bild verkleinern kb",
        "foto komprimieren",
        "bild online komprimieren",
        "foto auf 500 kb verkleinern",
      ],
      title: "Bild komprimieren online auf jede KB-Größe, ohne Upload",
      h1: "Bild komprimieren",
      blurb: "Beliebiges KB-Ziel, Standard 500 KB für Web-Fotos",
      metaDescription:
        "Bild komprimieren in deinem Browser auf 500 KB oder jede andere Größe. Zuerst sinkt die Qualität, dann werden Pixelmaße verkleinert. Nichts wird hochgeladen.",
      shortAnswer:
        "Bild komprimieren geht so: Wähle ein Foto, lass das Ziel von 500 KB stehen oder gib dein eigenes KB-Ziel ein, und drücke auf Bild komprimieren. So verkleinerst du die Dateigröße eines Fotos, ohne dass etwas hochgeladen wird.",
      actionLabel: "Bild komprimieren",
      howItWorks: [
        "Wähle ein JPG-, PNG-, WebP- oder HEIC-Foto von deinem Handy oder Computer.",
        "Behalte das Standardziel von 500 KB oder gib das genaue KB-Limit deiner Website ein.",
        "Das Tool im Hintergrund testet JPEG-Qualitätsstufen zwischen 92 und 60, damit das Bild scharf bleibt.",
        "Nur wenn das Foto bei Qualität 60 immer noch über dem Ziel liegt, werden die Pixelmaße verkleinert und die Größe erneut geprüft.",
        "Sieh dir das komprimierte JPG an und lade es direkt aus deinem Browser herunter.",
      ],
      facts: [
        { label: "Zielgröße", value: "Standardmäßig 500 KB. Du kannst jedes KB-Limit eingeben, das du brauchst" },
        { label: "Typische Verwendung", value: "Hochauflösende Web-Uploads, Portfoliofotos und E-Mail-Anhänge" },
        { label: "Ausgabeformat", value: "JPG" },
        { label: "Reihenfolge der Komprimierung", value: "Testet die JPEG-Qualität von 92 bis 60, bevor Breite oder Höhe verkleinert werden" },
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Maximale Dateigröße", value: "50 MB auf einem Computer, 30 MB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 69, Firefox ab Version 105, Safari ab Version 16.4" },
      ],
      faqs: [
        {
          q: "Wie komprimiere ich ein Bild, ohne dass es unscharf wird?",
          a: "Starte mit einem Ziel wie 500 KB. Dann passt das Tool nur die JPEG-Qualität an und behält die ursprüngliche Breite und Höhe in Pixeln.",
        },
        {
          q: "Kann ich statt 500 KB ein eigenes KB-Limit eingeben?",
          a: "Ja. Gib im KB-Feld das Ziel ein, das du brauchst, zum Beispiel 20, 50, 100 oder 200.",
        },
        {
          q: "Was passiert mit transparenten PNG-Hintergründen?",
          a: "Da die Komprimierung auf eine Zielgröße ein JPG ausgibt, werden transparente Hintergrundpixel mit einfarbigem Weiß gefüllt.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "500 KB Ziel", detail: "Gib jede Größe ein, die du brauchst" },
        { title: "JPG raus", detail: "Geprüft, unter dem Ziel" },
      ],
    },
    {
      slug: "resize-image",
      localSlug: "bildgroesse-aendern",
      primaryKeyword: "bildgröße ändern",
      secondaryKeywords: [
        "bild skalieren",
        "bild in pixeln verkleinern",
        "foto in pixeln ändern",
        "bildgröße in pixeln ändern",
      ],
      title: "Bildgröße ändern online, kostenlos und ohne Upload",
      h1: "Bildgröße ändern online",
      blurb: "Breite und Höhe in Pixeln, oder halbe und viertel Größe",
      metaDescription:
        "Bildgröße ändern online in Pixeln, direkt in deinem Browser. Gib Breite und Höhe ein oder nutze halbe oder viertel Größe. Nichts wird hochgeladen.",
      shortAnswer:
        "Bildgröße ändern geht so: Wähle die Datei in diesem Tool, gib Breite und Höhe in Pixeln ein und drücke auf Bild skalieren. Das Seitenverhältnis bleibt gesperrt, solange du es nicht ausschaltest.",
      actionLabel: "Bild skalieren",
      howItWorks: [
        "Wähle ein Bild. Die Seite zeigt eine Vorschau und die ursprüngliche Größe in Pixeln.",
        "Gib eine Breite oder Höhe ein. Seitenverhältnis beibehalten ist standardmäßig an, die andere Seite wird automatisch ergänzt.",
        "Oder drücke auf Halbe Größe oder Viertel Größe, um beide Felder auf einmal zu füllen.",
        "Drücke auf Bild skalieren. Das Tool zeichnet das Bild in deinem Browser in der neuen Pixelgröße neu.",
        "Lade das skalierte Bild herunter.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Ausgabeformat", value: "JPG, PNG und WebP behalten ihr Format. Andere Formate werden als JPG gespeichert" },
        { label: "Qualität", value: "JPG und WebP werden mit Qualität 90 gespeichert" },
        { label: "Größte Seite", value: "12000 Pixel" },
        { label: "Pixel insgesamt", value: "Etwa 16 Millionen Pixel" },
        { label: "Seitenverhältnis", value: "Standardmäßig beibehalten. Schalte Seitenverhältnis beibehalten aus, um Breite und Höhe getrennt festzulegen" },
        { label: "Maximale Dateigröße", value: "50 MB auf einem Computer, 30 MB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 69, Firefox ab Version 105, Safari ab Version 16.4" },
      ],
      faqs: [
        {
          q: "Wie ändere ich die Bildgröße in Pixeln?",
          a: "Wähle das Bild, gib eine Breite oder Höhe in Pixeln ein und drücke auf Bild skalieren. Wenn Seitenverhältnis beibehalten an ist, wird die andere Seite für dich berechnet.",
        },
        {
          q: "Wird ein Bild schärfer, wenn ich es vergrößere?",
          a: "Nein. Ein Bild größer zu machen, als es das Original ist, fügt keine Details hinzu, daher kann es weich wirken.",
        },
        {
          q: "Behält das Skalieren das Bildformat bei?",
          a: "JPG, PNG und WebP behalten ihr Format. Andere Formate werden als JPG gespeichert. JPG- und WebP-Dateien werden mit Qualität 90 gespeichert.",
        },
        {
          q: "Wie groß kann ich ein Bild maximal machen?",
          a: "Die längste Seite darf bis zu 12000 Pixel betragen, insgesamt sind etwa 16 Millionen Pixel möglich. Größere Werte sind nicht erlaubt.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 50 MB", detail: "Auf einem Computer" },
        { title: "Gleiches Format raus", detail: "JPG, PNG und WebP bleiben, wie sie sind" },
      ],
    },
    {
      slug: "heic-to-jpg",
      localSlug: "heic-in-jpg",
      primaryKeyword: "heic in jpg",
      secondaryKeywords: [
        "iphone foto in jpg umwandeln",
        "heic umwandeln",
        "heic in jpg konvertieren",
        "heic bild auf windows öffnen",
      ],
      title: "HEIC in JPG umwandeln online, ohne Upload",
      h1: "HEIC in JPG umwandeln",
      blurb: "iPhone-Fotos auf Windows und in Formularen öffnen",
      metaDescription:
        "HEIC in JPG umwandeln, direkt im Browser. Wähle das iPhone-Foto, lege die JPG-Qualität fest und lade die Datei herunter. Nichts wird hochgeladen.",
      shortAnswer:
        "Mit diesem Browser-Tool kannst du HEIC in JPG umwandeln und iPhone-Fotos unter Windows öffnen. Wähle die HEIC-Datei, stelle eine Qualität ein und drücke auf In JPG umwandeln.",
      actionLabel: "In JPG umwandeln",
      howItWorks: [
        "Wähle ein HEIC- oder HEIF-Foto von deinem iPhone oder Computer.",
        "Wähle eine JPG-Qualität: 92 für die größte Datei, 80 ausgewogen oder 60 für die kleinste.",
        "Drücke auf In JPG umwandeln. Dieser HEIC-Bildkonverter dekodiert das Foto in deinem Browser.",
        "Das Foto wird richtig herum gedreht, bevor es gespeichert wird.",
        "Lade die JPG-Datei herunter, sobald die Umwandlung fertig ist.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Eingabe", value: "HEIC- oder HEIF-Fotos, wie sie ein iPhone speichert" },
        { label: "Ausgabe", value: "JPG" },
        { label: "Qualität", value: "92 für die größte Datei, 80 ausgewogen oder 60 für die kleinste Datei" },
        { label: "Dekodierung", value: "Safari liest HEIC selbst. Andere Browser laden einen Decoder herunter, wenn das erste Foto umgewandelt wird" },
        { label: "Mehrere Bilder", value: "Eine HEIC-Datei mit mehreren Bildern liefert das Hauptbild" },
        { label: "Live-Fotos", value: "Der Videoteil eines Live-Fotos ist nicht enthalten" },
        { label: "Maximale Dateigröße", value: "50 MB auf einem Computer, 30 MB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 69, Firefox ab Version 105, Safari ab Version 16.4" },
      ],
      faqs: [
        {
          q: "Wie wandle ich ein HEIC-Foto in JPG um?",
          a: "Wähle das HEIC-Foto, stelle eine Qualität ein und drücke auf In JPG umwandeln. Lade das JPG herunter, sobald die Umwandlung fertig ist.",
        },
        {
          q: "Warum öffnet sich mein iPhone-Foto nicht unter Windows?",
          a: "iPhones speichern Fotos standardmäßig als HEIC. Viele Windows-Apps, Websites und Upload-Formulare können HEIC nicht öffnen, daher ist eine JPG-Kopie einfacher zu nutzen.",
        },
        {
          q: "Kann ich mehrere HEIC-Fotos auf einmal umwandeln?",
          a: "Nein. Das Tool wandelt ein Foto nach dem anderen um, wiederhole die Schritte also für jedes Bild.",
        },
        {
          q: "Behält das JPG die Ausrichtung des Fotos bei?",
          a: "Ja. Das Foto wird richtig herum gedreht, bevor es gespeichert wird, es kommt also nicht seitlich heraus.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 50 MB", detail: "Auf einem Computer" },
        { title: "JPG raus", detail: "Bereit zum Herunterladen" },
      ],
      options: {
        quality: {
          label: "Qualität",
          choices: {
            "60": "Niedriger, kleinere Datei",
            "80": "Ausgewogen",
            "92": "Hoch, größere Datei",
          },
        },
      },
      commonMistake: {
        message: "Dieses Foto ist schon ein JPG, es gibt also nichts umzuwandeln.",
        hint: "Ein iPhone gibt Websites beim Auswählen aus der Fotomediathek meist eine JPG-Kopie. Um ein originales HEIC umzuwandeln, wähle es in der App Dateien aus oder öffne diese Seite auf einem Computer.",
      },
    },
    {
      slug: "compress-video-to-size",
      localSlug: "video-verkleinern",
      primaryKeyword: "video verkleinern",
      secondaryKeywords: [
        "video komprimieren",
        "video auf 10 mb verkleinern",
        "videogröße verringern",
        "video auf größe komprimieren",
      ],
      title: "Video verkleinern auf eine Größe, kostenlos und privat",
      h1: "Video verkleinern auf eine bestimmte Größe",
      blurb: "Beliebiges Ziel in MB, die Bitrate passt sich an",
      metaDescription:
        "Video verkleinern auf eine bestimmte Größe in MB. Gib das Ziel ein, und das Tool passt die Datei in deinem Browser an. Kein Upload, kein Konto.",
      shortAnswer:
        "Video verkleinern auf eine bestimmte Größe in MB geht so: Wähle die Datei, gib das gewünschte Ziel ein und drücke auf Video komprimieren. Das Tool setzt die Bitrate anhand deines Ziels und der Länge des Clips und prüft danach, ob das Ergebnis passt.",
      actionLabel: "Video komprimieren",
      howItWorks: [
        "Wähle ein Video von deinem Handy oder Computer. Es bleibt auf deinem Gerät.",
        "Gib die Zielgröße in MB ein, zum Beispiel 10 MB, was der Standard ist. So kannst du ein Video auf 10 MB verkleinern.",
        "Das Tool teilt die Zielgröße durch die Videolänge, um eine Bitrate zu erhalten, und lässt einen kleinen Sicherheitsabstand.",
        "Ist diese Bitrate zu niedrig für ein gutes Bild, senkt das Tool zusätzlich die Auflösung, damit die Datei sauber kleiner wird.",
        "Das Ergebnis wird geprüft, damit du das Video verkleinern kannst, ohne das Ziel zu überschreiten. Ist die Datei zu groß, versucht das Tool es mit niedrigerer Einstellung erneut, bevor du sie herunterlädst.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät" },
        { label: "Upload", value: "Keiner. Das Video wird nie an einen Server geschickt" },
        { label: "Standardziel", value: "10 MB. Du kannst jede Größe eingeben" },
        { label: "Konto", value: "Nicht nötig" },
        { label: "Eingabeformate", value: "MP4, MOV, WebM und MKV, wenn dein Browser das Video darin dekodieren kann" },
        { label: "Ausgabeformat", value: "MP4 mit H.264-Video und AAC-Ton" },
        { label: "Maximale Dateigröße", value: "2 GB auf einem Computer, 1 GB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 94, Safari ab Version 16.4, Firefox ab Version 130 auf einem Computer" },
      ],
      faqs: [
        {
          q: "Wie komprimiere ich ein Video auf eine bestimmte Größe?",
          a: "Wähle das Video, gib die gewünschte Größe in MB ein und drücke auf Video komprimieren. Das Tool berechnet die Bitrate, die zu deinem Ziel passt, und prüft die endgültige Dateigröße, bevor du herunterlädst.",
        },
        {
          q: "Verringert ein kleineres Video die Qualität?",
          a: "Ja. Eine kleinere Datei hat pro Sekunde Video weniger Bits, daher geht etwas Detail verloren. Kurze Clips behalten bei gleicher Zielgröße mehr Qualität als lange. Bei langen Videos und kleinen Zielen senkt das Tool die Auflösung, damit das Bild sauber bleibt.",
        },
        {
          q: "Wird mein Video auf einen Server hochgeladen?",
          a: "Nein. Das Video wird von deinem eigenen Browser gelesen und komprimiert. Nichts wird irgendwohin gesendet, daher funktioniert es auch bei privaten Videos.",
        },
        {
          q: "Warum ist das Ergebnis etwas kleiner als mein Ziel?",
          a: "Das Tool zielt absichtlich etwas unter deinem Ziel. Videoencoder treffen keine exakte Größe, daher sorgt der Abstand dafür, dass die Datei das Limit einhält.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "10 MB Ziel", detail: "Gib jede Größe ein, die du brauchst" },
        { title: "MP4 raus", detail: "H.264-Video, AAC-Ton" },
      ],
    },
    {
      slug: "compress-video-for-whatsapp",
      localSlug: "video-fuer-whatsapp-verkleinern",
      primaryKeyword: "video für whatsapp verkleinern",
      secondaryKeywords: [
        "großes video auf whatsapp senden",
        "whatsapp videogröße begrenzen",
        "video für whatsapp komprimieren",
        "video kleiner machen für whatsapp",
      ],
      title: "Video für WhatsApp verkleinern, kostenlos und im Browser",
      h1: "Video für WhatsApp verkleinern",
      blurb: "64 MB passt bei langsamen und schnellen Verbindungen",
      metaDescription:
        "Video für WhatsApp verkleinern, direkt in deinem Browser. Das Ziel von 64 MB passt auch bei langsameren Verbindungen zum Videolimit. Kein Upload, kein Konto.",
      shortAnswer:
        "WhatsApp verschickt ein Video als Medium bis 64 MB bei langsamer Verbindung und bis 100 MB bei schneller. Um ein Video für WhatsApp zu verkleinern, behalte das Ziel von 64 MB und drücke auf Video komprimieren. Dann geht es über jede Verbindung durch.",
      actionLabel: "Video komprimieren",
      howItWorks: [
        "Wähle das Video, das du senden willst. Dein Browser liest es, und noch nichts geht an WhatsApp.",
        "Das Ziel von 64 MB ist das kleinere der beiden WhatsApp-Videolimits, damit eine Datei bei beiden Verbindungsgeschwindigkeiten funktioniert.",
        "Das Tool setzt die Bitrate aus diesem Ziel und der Videolänge, mit einem kleinen Abstand.",
        "Ist die Bitrate für ein sauberes Bild zu niedrig, wird zuerst die Auflösung gesenkt.",
        "Das Ergebnis wird mit dem Ziel verglichen. Ist es zu groß, wird eine niedrigere Bitrate versucht. Lade danach die MP4-Datei herunter.",
      ],
      facts: [
        {
          label: "WhatsApp: Video als Medium bei schneller Verbindung",
          value: "100 MB bei 720p. Geprüft 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: Video als Medium bei langsamer Verbindung",
          value: "64 MB bei 480p. Geprüft 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: jede Datei als Dokument",
          value: "2 GB. Geprüft 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        { label: "Ziel auf dieser Seite", value: "Standardmäßig 64 MB, das kleinere der beiden WhatsApp-Videolimits. Du kannst eine andere Größe eingeben" },
        { label: "Ausgabeformat", value: "MP4 mit H.264-Video und AAC-Ton" },
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Maximale Dateigröße", value: "2 GB auf einem Computer, 1 GB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 94, Safari ab Version 16.4, Firefox ab Version 130 auf einem Computer" },
      ],
      faqs: [
        {
          q: "Wie verschicke ich ein großes Video auf WhatsApp?",
          a: "Komprimiere es auf 64 MB und sende die MP4 dann als Video in WhatsApp. Eine Datei, die für das Videolimit zu groß ist, kannst du als Dokument senden, das bis zu 2 GB erlaubt.",
        },
        {
          q: "Warum ist das WhatsApp-Ziel 64 MB?",
          a: "64 MB ist das kleinere der beiden WhatsApp-Videolimits. Das Limit bei schneller Verbindung liegt bei 100 MB, das bei langsamer bei 64 MB. Eine Datei mit 64 MB wird daher bei beiden verschickt.",
        },
        {
          q: "Kann ich ein Video über 2 GB auf WhatsApp senden?",
          a: "Nein. WhatsApp-Dokumente sind auf 2 GB begrenzt. Ein größeres Video musst du daher vor dem Senden kürzen.",
        },
        {
          q: "Lädt das Komprimieren mein Video hoch?",
          a: "Nein. Das Komprimieren läuft in deinem Browser. Die MP4-Datei geht erst an WhatsApp, wenn du sie von deinem Handy oder Computer sendest.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "64 MB Ziel", detail: "Von der Hilfeseite von WhatsApp" },
        { title: "MP4 raus", detail: "H.264-Video, AAC-Ton" },
      ],
    },
    {
      slug: "mp4-to-mp3",
      localSlug: "mp4-in-mp3",
      primaryKeyword: "mp4 in mp3",
      secondaryKeywords: [
        "mp4 in mp3 umwandeln",
        "audio aus video extrahieren",
        "video in mp3 umwandeln",
        "mp3 aus mp4 bekommen",
      ],
      title: "MP4 in MP3 umwandeln, kostenlos und ohne Upload",
      h1: "MP4 in MP3 umwandeln",
      blurb: "Entfernt die Tonspur mit standardmäßig 192 kbps",
      metaDescription:
        "MP4 in MP3 umwandeln, direkt in deinem Browser. Die Tonspur wird aus dem Video genommen und als MP3 in der gewählten Qualität kodiert. Kein Upload, kein Konto.",
      shortAnswer:
        "MP4 in MP3 umwandeln geht so: Wähle das Video und drücke auf In MP3 umwandeln. Du erhältst eine MP3 mit standardmäßig 192 kbps, die Bildspur wird weggelassen.",
      actionLabel: "In MP3 umwandeln",
      howItWorks: [
        "Wähle eine MP4, MOV, WebM oder ein anderes Video von deinem Gerät.",
        "Um Audio aus einem Video zu extrahieren, sucht das Tool die Tonspur in der Datei und lässt das Bild weg.",
        "Es dekodiert diesen Ton und kodiert ihn als MP3 mit der gewählten Bitrate. Standard sind 192 kbps.",
        "Hat das Video keine Tonspur, stoppt das Tool und zeigt einen klaren Fehler.",
        "Lade die MP3-Datei herunter.",
      ],
      facts: [
        { label: "Wo es läuft", value: "In deinem Browser, auf deinem Gerät. Nichts wird hochgeladen" },
        { label: "Eingabeformate", value: "MP4, MOV, WebM und andere gängige Videodateien" },
        { label: "Ausgabeformat", value: "MP3" },
        { label: "Qualitätsstufen", value: "64 bis 320 kbps. Standard sind 192 kbps" },
        { label: "Maximale Dateigröße", value: "2 GB auf einem Computer, 1 GB auf einem Handy" },
        { label: "Browser", value: "Chrome und Edge ab Version 94, Firefox ab Version 130, Safari ab Version 26" },
      ],
      faqs: [
        {
          q: "Wie bekomme ich MP3-Audio aus einem MP4-Video?",
          a: "Wähle die MP4-Datei auf dieser Seite und drücke auf In MP3 umwandeln. Der Ton wird aus dem Video genommen und als MP3-Datei gespeichert, die du herunterladen kannst.",
        },
        {
          q: "Verliert man Qualität beim Umwandeln von MP4 in MP3?",
          a: "Oft ein wenig. Der Ton wird dekodiert und erneut als MP3 kodiert, das fügt etwas Verlust hinzu. Mit 320 kbps bleibt am meisten Detail erhalten, der Standard ist 192 kbps.",
        },
        {
          q: "Was passiert, wenn mein Video keinen Ton hat?",
          a: "Das Tool zeigt einen klaren Fehler statt einer MP3, weil keine Tonspur zum Umwandeln vorhanden ist.",
        },
        {
          q: "Wird mein Video beim Umwandeln hochgeladen?",
          a: "Nein. Dein Browser liest das Video und erstellt die MP3, daher bleibt die Datei auf deinem Handy oder Computer.",
        },
      ],
      strip: [
        { title: "Bleibt auf deinem Gerät", detail: "Deine Datei wird nie hochgeladen" },
        { title: "Bis 2 GB", detail: "Auf einem Computer" },
        { title: "MP3 raus", detail: "Bereit zum Herunterladen" },
      ],
      options: {
        bitrate: {
          label: "MP3-Qualität",
          choices: {
            "64": "64 kbps, kleinste",
            "96": "96 kbps, klein",
            "128": "128 kbps, normal",
            "192": "192 kbps, hoch",
            "320": "320 kbps, beste",
          },
        },
      },
    },
  ],
  limitPages: [
    {
      slug: "whatsapp-video-size-limit",
      localSlug: "whatsapp-video-maximale-groesse",
      platform: "WhatsApp",
      primaryKeyword: "whatsapp video maximale größe",
      title: "WhatsApp Video maximale Größe: 100 MB, 64 MB und 2 GB",
      h1: "WhatsApp Video maximale Größe",
      metaDescription:
        "WhatsApp Video maximale Größe: 100 MB mit 720p bei schneller Verbindung, 64 MB mit 480p bei langsamer. Dokumente bis 2 GB. Mit Quelle und Prüfdatum.",
      shortAnswer:
        "WhatsApp erlaubt Videos bis 100 MB mit 720p bei schneller Verbindung und bis 64 MB mit 480p bei langsamer. Jede Datei, die als Dokument gesendet wird, darf bis zu 2 GB groß sein.",
      tips: [
        "Komprimiere das Video auf 64 MB. Diese Größe kommt bei langsamen und schnellen Verbindungen gleichermaßen durch.",
        "Schneide es auf den Teil zu, den du brauchst. Ein kürzerer Clip ist eine kleinere Datei.",
        "Um die volle Qualität zu behalten, sende das Video als Dokument statt als Medium. Dokumente dürfen bis zu 2 GB groß sein.",
      ],
      faqs: [
        {
          q: "Wie groß darf ein Video bei WhatsApp maximal sein?",
          a: "100 MB mit 720p, wenn deine Verbindung schneller ist, und 64 MB mit 480p, wenn sie langsamer ist. Das gilt für Videos, die als Medium gesendet werden.",
        },
        {
          q: "Wie sende ich ein langes Video auf WhatsApp?",
          a: "Komprimiere es auf 64 MB oder kürze es auf einen kürzeren Clip. Oder sende es als Dokument, das WhatsApp bis zu 2 GB erlaubt.",
        },
        {
          q: "Warum senkt WhatsApp die Qualität meines Videos?",
          a: "Videos, die als Medium gesendet werden, bleiben je nach Verbindung bei 720p oder 480p. Wenn du die Datei als Dokument sendest, bleibt sie unverändert.",
        },
        {
          q: "Wie groß darf ein WhatsApp-Dokument sein?",
          a: "2 GB für jede Datei, die als Dokument gesendet wird.",
        },
      ],
      rows: {
        whatsappVideoFast: {
          appliesTo: "Video als Medium bei schneller Verbindung",
        },
        whatsappVideoSlow: {
          appliesTo: "Video als Medium bei langsamer Verbindung",
        },
        whatsappDocument: {
          appliesTo: "Jede Datei, die als Dokument gesendet wird",
        },
      },
      toolSlugs: ["compress-video-for-whatsapp", "compress-video-to-size"],
    },
    {
      slug: "gmail-attachment-size-limit",
      localSlug: "gmail-anhang-maximale-groesse",
      platform: "Gmail",
      primaryKeyword: "gmail anhang maximale größe",
      title: "Gmail Anhang maximale Größe: 25 MB pro E-Mail",
      h1: "Gmail Anhang maximale Größe",
      metaDescription:
        "Gmail Anhang maximale Größe: 25 MB für alle Anhänge einer E-Mail in persönlichen Konten. Größere Dateien gehen als Google-Drive-Links. Mit Quelle und Prüfdatum.",
      shortAnswer:
        "Gmail erlaubt bis zu 25 MB in einer E-Mail mit einem persönlichen Konto. Das ist die Summe aller Anhänge, größere Dateien werden stattdessen als Google-Drive-Links gesendet.",
      tips: [
        "Komprimiere ein Video auf 18 MB mit dem Tool Video verkleinern. E-Mails fügen Kodierungsaufwand hinzu, daher kann eine Datei, die genau 25 MB groß ist, trotzdem abgelehnt werden.",
        "Komprimiere Fotos, bevor du sie anhängst. Ein paar Fotos in voller Handygröße können 25 MB füllen.",
        "Komprimiere ein großes PDF, oder verschicke es in getrennten E-Mails.",
        "Bei größeren Dateien lass Gmail einen Google-Drive-Link senden statt eines Anhangs.",
      ],
      faqs: [
        {
          q: "Wie groß darf ein Anhang in Gmail maximal sein?",
          a: "25 MB für alle Anhänge einer E-Mail in einem persönlichen Gmail-Konto. Dateien darüber werden als Google-Drive-Links gesendet.",
        },
        {
          q: "Gilt das Gmail-Limit pro Datei oder pro E-Mail?",
          a: "Pro E-Mail. Die 25 MB sind die Summe aller Anhänge in der Nachricht.",
        },
        {
          q: "Wie sende ich ein Video größer als 25 MB in Gmail?",
          a: "Komprimiere es auf etwa 18 MB mit dem Tool Video verkleinern, oder sende es als Google-Drive-Link.",
        },
        {
          q: "Warum sagt Gmail, dass meine 20 MB große Datei zu groß ist?",
          a: "Anhänge werden beim Kodieren für E-Mails um etwa ein Drittel größer. Halte die Summe daher deutlich unter 25 MB.",
        },
      ],
      rows: {
        gmail: {
          appliesTo: "Alle Anhänge in einer Nachricht, persönliche Konten",
          note: "Größere Dateien werden stattdessen als Google-Drive-Links gesendet.",
        },
      },
      toolSlugs: ["compress-video-to-size", "compress-image", "compress-pdf"],
    },
  ],
};

export default content;
