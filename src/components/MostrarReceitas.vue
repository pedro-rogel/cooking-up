<script lang="ts">
import Receitas from '@/http/receitas';
import type IReceita from '@/interfaces/IReceita';
import CardReceita from './CardReceita.vue';

export default {
    name: 'MostrarReceitas',
    data() {
        return { receitas: [] as IReceita[] }
    },
    async created() {
        this.receitas = await Receitas()

    },
    components: { CardReceita }
}
</script>

<template>
    <section>
        <h1>Receitas</h1>
        <p>Resultados encontrados: {{ receitas.length }}</p>
        <div v-if="receitas.length > 0">
            <p>Veja as opções de receitas que encontramos com os ingredientes que você tem
                por
                ai!</p>
            <CardReceita :receitas="receitas" />
        </div>

        <img src="../assets/imagens-main/sem-receitas.png" alt="">




    </section>
</template>
