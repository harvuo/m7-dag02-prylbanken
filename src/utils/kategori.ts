// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg:
    "Verktyg är redskap som används för att utföra olika uppgifter, såsom snickeri, reparationer och byggprojekt.",
  Sport:
    "Sport omfattar olika fysiska aktiviteter och spel som främjar hälsa, kondition och samarbete, såsom fotboll, tennis och simning. ",
  Fest: "Fest omfattar tillställningar och evenemang som firas för att fira något särskilt, såsom födelsedagar, bröllop och konserter.",
  Trädgård:
    "Trädgård omfattar aktiviteter och redskap som används för att omsorgsa och underhålla trädgårdar, såsom plantering, beskärning och gödsling.",
  Teknik:
    "Teknik omfattar apparater och system som används för att lösa problem eller utföra uppgifter, såsom datorer, telefoner och elverktyg.",
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
  void kategori;
  return kategoriBeskrivning[kategori];
}
