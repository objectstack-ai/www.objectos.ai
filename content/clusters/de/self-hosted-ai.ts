import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored German copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'self-hosted-ai',
  title: 'Selbst gehostete KI für Unternehmensanwendungen',
  shortTitle: 'Selbst gehostete KI',
  description:
    'Wann Unternehmens-KI selbst gehostet werden sollte, welche Teile der Runtime am wichtigsten sind und wie Berechtigungen, Freigaben, Tools und Audit-Logs unter Kontrolle bleiben.',
  eyebrow: 'Governance-Leitfaden',
  lead:
    'Bei selbst gehosteter KI geht es nicht nur darum, wo das Modell läuft. Sobald KI Geschäftsdaten liest und Tools aufruft, wird die Runtime der Anwendung, die Objekte, Berechtigungen, Freigaben und Audit-Nachweise steuert, zum entscheidenden Kontrollpunkt.',
  definition:
    'Mit einer selbst gehosteten KI-Anwendungsplattform betreiben Unternehmen die kontrollierte Geschäfts-Runtime in ihrer eigenen Infrastruktur. Das Modell kann lokal oder extern sein, aber Datenzugriff, Tools, Workflow-Ausführung und Audit-Vorgaben bleiben in der Hand des Unternehmens. Auf diese Beschreibung passen hier zwei Dinge: das kostenlose ObjectStack-Framework unter Apache-2.0 und das lizenzierte, selbst betriebene ObjectOS Enterprise, eine Edition auf Vertragsbasis, die die KI im Produkt ergänzt.',
  whyNow: [
    'KI-Agenten brauchen zunehmend Zugriff auf sensible Kunden-, Betriebs- und Finanzdaten.',
    'Regulierte Teams brauchen Nachweise, wer worauf zugegriffen hat, welche Aktion lief und welche Freigabe nötig war.',
    'Sicherheitsteams brauchen eine klare Stelle, an der Vorgaben zu Identität, Netzwerk, Schlüsseln und Protokollierung durchgesetzt werden.',
  ],
  capabilities: [
    'Geschäftsobjekte, Tool-Register, Freigaben und Audit-Logs in kontrollierter Infrastruktur betreiben: kostenlos mit dem quelloffenen ObjectStack-Framework oder lizenziert als selbst betriebenes ObjectOS, wenn Sie AI Builder und Ask im Produkt auf eigener Infrastruktur wollen.',
    'Externe oder lokale Modelle über ausdrückliche Vorgaben anbinden statt über fest verdrahtete Annahmen.',
    'Dateien, Datensätze, Protokolle und Zugangsdaten an bestehende Unternehmenskontrollen anpassen.',
    'Agenten begrenzte Tools geben statt uneingeschränkter Administratorzugänge.',
  ],
  useCases: [
    'KI-Workflows rund um sensible CRM-, Vertrags-, Personal- oder Betriebsdaten einführen.',
    'KI-Agenten Nutzer unterstützen lassen, ohne die rollenbasierte Zugriffskontrolle zu umgehen.',
    'Regulierte Umgebungen unterstützen, die Audit-Nachweise und Kontrolle über die Infrastruktur verlangen.',
  ],
  faq: [
    {
      question: 'Braucht selbst gehostete KI ein lokales Modell?',
      answer:
        'Nicht immer. Zuerst unter Kontrolle gehört oft die Runtime der Anwendung: Geschäftsobjekte, Tools, Freigaben, Berechtigungen und Audit-Logs. Modelle können je nach Vorgabe lokal oder extern sein.',
    },
    {
      question: 'Warum ist die Runtime wichtiger als die Chat-Oberfläche?',
      answer:
        'Die Runtime entscheidet, welche Datensätze gelesen werden dürfen, welche Tools laufen, welche Aktionen eine Freigabe brauchen und welche Nachweise bleiben. Eine Chat-Oberfläche allein kann diese Regeln nicht verlässlich durchsetzen.',
    },
    {
      question: 'Wie sollten Agenten in einer selbst gehosteten Umgebung auf Geschäftsdaten zugreifen?',
      answer:
        'Agenten sollten im Namen eines Nutzers oder einer verwalteten Dienstidentität handeln, deren Berechtigungen übernehmen, ausdrücklich freigegebene Tools aufrufen und jede wesentliche Aktion im Audit-Log festhalten.',
    },
    {
      question: 'Ist Self-Hosting kostenlos, und was ergänzt ObjectOS?',
      answer:
        'Kostenlos selbst hosten Sie ObjectOS Community auf Basis des quelloffenen ObjectStack-Frameworks (Apache-2.0): Protokoll, Kernel, CLI, Produktions-Runtime, Console und MCP-Server, ohne Funktionsunterschied zwischen Entwicklung und Produktion; Ihre eigene KI binden Sie über MCP an. Die lizenzierte, selbst betriebene Edition ist ObjectOS Enterprise: eine Edition, privat installiert, mit Ask und AI Builder (Vorschau) im Produkt, KI-Governance, Datensatzzugriff nach Organisationshierarchie, Offline-Lizenz per Vertrag, standardmäßig aktivem SCIM 2.0 sowie Optionen für ein eigenes Modell und SLA-Support, lizenziert je KI-Nutzer ab 25 Nutzern. Single Sign-on ist Open Source, Enterprise ergänzt den Support dafür; mehrere Organisationen auf einer Installation sind bei ObjectOS Enterprise lizenziert und unterstützt. Hochverfügbarkeit über mehrere Replikate ist in Entwicklung und wird noch nicht angeboten. Ihre Ontologie besteht aus gewöhnlichen ObjectStack-Metadaten. Der Export aus ObjectOS Cloud oder ObjectOS Enterprise zum Betrieb auf der quelloffenen ObjectStack-Runtime ist geplant. Zum Start: npm create objectstack@latest, den Coding-Agenten auf das erzeugte Projekt und dessen AGENTS.md ansetzen, dann npx os dev --ui.',
    },
  ],
};

export default page;
