<template>
    <b-badge variant="success" class="" :style="{ backgroundColor: methodColor}">
        {{ method }}
    </b-badge>
</template>

<script>
export default {
    name: 'ResourceMethod',
    props: {
        method: {
            type: String,
            required: true
        }
    },
    computed: {
        methodColor() {
            switch (this.method) {
                case 'GET':
                    return '#43a047';
                case 'POST':
                    return '#ffc400';
                case 'PUT':
                    return '#1976d2';
                case 'PATCH':
                    return '#d81b60';
                case 'DELETE':
                    return '#d32f2f';
                default:
                    return '#455a64';
            }
        }
    }
}
</script>

<style scoped>
.badge {
    width: 80px;
    padding: .3em 0;
    margin-right: 1rem;
}
</style>