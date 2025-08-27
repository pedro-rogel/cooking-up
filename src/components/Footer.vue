<script lang="ts">
export default {
    name: 'Footer'
}
</script>

<template>
    <footer class="rodape">
        <p class="text">Desenvolvido por Pedro Rogel | 2025 - Projeto fictício sem fins comerciais.</p>
    </footer>
</template>

<style scoped>
.rodape {
    background: var(--verde-escuro, #263A29);
    padding: 1.5rem 7.5rem;
    display: flex;
    justify-content: center;
    align-items: center;

}

@media only screen and (max-width: 1300px) {
    .rodape {
        padding: 1.5rem 3.75rem;
    }
}


@media only screen and (max-width: 767px) {
    .rodape {
        padding: 1.5rem;
    }
}

.text {
    color: var(--creme);
    font-family: var(--font-family-padrao);
    line-height: 150%;
    font-weight: normal;
    font-size: 18px;
}
</style>