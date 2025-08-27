import type IReceita from "@/interfaces/IReceita";

export default async function Receitas() {
  const resp = await fetch(
    "https://gist.githubusercontent.com/antonio-evaldo/002ad55e1cf01ef3fc6ee4feb9152964/raw/bf463b47860043da3b3604ca60cffc3ad1ba9865/receitas.json"
  );
  !resp.ok ? console.error(resp.status) : console.log("Resposta da API: ", resp);
  const data: IReceita[] = await resp.json();
  console.log("INFORMAÇÕES DA API: ", data);
  return data;
}
