import { Fragment } from "react";
import { Link } from "@/i18n/nvavigation";

const links = {
  "utah beach tours": "/dday/utah-beach",
  "gold beach tours": "/dday/gold-beach",
  "omaha beach tours": "/dday/omaha-beach",
  "american cemetery normandy visit": "/dday/american-cemetery-normandy",
  "american cemetery normandy": "/dday/american-cemetery-normandy",
  "normandy tours from paris": "/dday/normandy-tours-from-paris",
  "private normandy tours": "/dday/private-normandy-tours",
  "normandy d day tours": "/dday/normandy-dday-tours",
  "no limit chauffeur": "/",
};

const annotations = /(?:private normandy tours \[Lien vers page tours privés en Normandie\]|normandy d day tours \[Lien vers page mère plages du débarquement\])/gi;

export default function RichCopy({ copy }) {
  return copy.map(({ text, bold, underline }, index) => {
    if (text === "[") return null;
    const label = underline ? text.replace(/[\[\]]/g, "") : text;
    const href = underline && links[label.trim().toLowerCase()];
    const value = href ? <Link href={href}>{label}</Link> : underline ? <u>{label}</u> :
      label.split(annotations).map((part, i, parts) => {
        if (parts.length === 1) return part;
        const match = [...label.matchAll(annotations)][i];
        const anchor = match?.[0].split(" [")[0];
        return <Fragment key={i}>{part}{anchor && <Link href={links[anchor.toLowerCase()]}>{anchor}</Link>}</Fragment>;
      });
    return <Fragment key={index}>{bold ? <strong>{value}</strong> : value}</Fragment>;
  });
}
