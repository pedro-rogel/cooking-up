import type ICategoria from "@/interfaces/ICategoria";

export default async function ObterCategorias() {
  const resp = await fetch(
    "https://gist.githubusercontent.com/antonio-evaldo/002ad55e1cf01ef3fc6ee4feb9152964/raw/bf463b47860043da3b3604ca60cffc3ad1ba9865/categorias.json"
  );
  if (!resp.ok) console.error(resp.status);
  console.log("RESPOSTA DA API: ", resp);
  const data:ICategoria[] = await resp.json();
  console.log('Informções da API: ', data)
  return data;
}
