<script lang="ts">
export default {
    name: 'Footer'
}
</script>

<template>
    <footer class="rodape"><p class="text">Desenvolvido por Pedro Rogel | 2025 - Projeto fictício sem fins comerciais.</p></footer>
</template>

<style scoped>
.rodape {
    background-color: var(--verde-escuro);
    width: 100%;
    height: 75px;
    display: flex;
    justify-content: center;
    align-items: center;

}

.text {
    color: var(--creme);
    font-family: var(--font-family-padrao);
    line-height: 150%;
    font-weight: normal;
    font-size: 18px;
}
</style>0