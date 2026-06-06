<template>
    <div :class="['overflow-hidden w-full']">
        <ElsaAi />
        <Feedback />
    </div>
</template>

<script>
import ElsaAi from './ElsaAi.vue';
import Feedback from './Feedback.vue';

export default {
    components: {
        ElsaAi,
        Feedback
    },
}
</script>
