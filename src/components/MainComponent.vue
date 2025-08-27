<script lang="ts">
import MostrarReceitas from "./MostrarReceitas.vue";
import SelecionarIngredientes from "./SelecionarIngredientes.vue";
import SuaLista from "./SuaLista.vue";

import Tag from "./Tag.vue";

type Pagina = "SelecionarIngredientes" | "MostrarReceita";

export default {
  data() {
    return {
      ingredientes: [] as Array<string>,
      conteudo: "SelecionarIngredientes" as Pagina,
    };
  },
  methods: {
    removerIngrediente(ingrediente: string) {
      this.ingredientes = this.ingredientes.filter(
        (lista) => ingrediente !== lista
      );
    },
    adicionarIngrediente(ingrediente: string) {
      this.ingredientes.push(ingrediente);
    },
    navegar(pagina:Pagina){
        this.conteudo = pagina
    }
  },
  components: { SelecionarIngredientes, Tag, SuaLista, MostrarReceitas },
  name: "MainComponent",
};
</script>

<template>
  <main class="conteudo-principal">
    <SuaLista :ingredientes="ingredientes" />

    <SelecionarIngredientes
      @adicionarIngrediente="adicionarIngrediente"
      @removerIngrediente="removerIngrediente"
      @buscar-receitas="navegar('MostrarReceita')"
      v-if="conteudo === 'SelecionarIngredientes'"
    />

    <MostrarReceitas v-else-if="conteudo === 'MostrarReceita'"/>
    
  </main>
</template>

<style scoped>
.conteudo-principal {
  padding: 6.5rem 7.5rem;
  border-radius: 3.75rem 3.75rem 0rem 0rem;
  background: var(--creme, #fffaf3);
  color: var(--cinza, #444);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5rem;
}

@media only screen and (max-width: 1300px) {
  .conteudo-principal {
    padding: 5rem 3.75rem;
    gap: 3.5rem;
  }
}

@media only screen and (max-width: 767px) {
  .conteudo-principal {
    padding: 4rem 1.5rem;
    gap: 4rem;
  }
}
</style>
