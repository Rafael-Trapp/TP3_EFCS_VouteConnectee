import { Timestamp } from "firebase/firestore";

//Fonction crée par IA afin de formater la date de type TimeStamp vers string
//prompt: Aide moi à construire une fonction pour formater mon type TimeStamp vers string
export default function formaterDate  (date: Timestamp) : string {
  const d = date.toDate();
  const jj = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const aaaa = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${jj}/${mm}/${aaaa} ${hh}:${min}`;
}