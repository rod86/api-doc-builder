<template>
    <b-nav vertical>
        <b-nav-item :to="{ name: 'home' }" exact>Home</b-nav-item>
        <b-nav-item :to="{ name: 'resources' }">Resources</b-nav-item>
        <b-nav-item :to="{ name: 'config' }">Config</b-nav-item>
    </b-nav>
</template>

<script>
export default {
    name: 'Navigation'
}
</script>

<style scoped>
.nav-link {
    color: #ffffff;
}
.nav-link.active ,
.router-link-exact-active,
.router-link-active {
    background-color: #3a4248;
}
.nav-link:hover {
    background-color: #007bff;
}
</style>