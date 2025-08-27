<script lang="ts">
import type IReceita from '@/interfaces/IReceita';


export default {
    props: {
        receitas: { type: Array<IReceita>, required: true }

    },
    name: 'CardReceita'
}
</script>

<template>

    <ul>
        <li v-for="receita in receitas" :key="receita.nome">
            <img :src="`imagens/receitas/${receita.imagem}`" alt="">
            <div>
                {{ receita.nome }}
            </div>

        </li>
    </ul>

</template>