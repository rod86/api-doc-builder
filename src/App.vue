<template>
    <div id="app">
        <router-view />
    </div>
</template>

<script>
import Vue from 'vue';
import Layout from './components/layout/Layout';
import Spinner from './components/global/Spinner';

Vue.component('Layout', Layout);
Vue.component('Spinner', Spinner);

export default {
    name: 'App'
};
</script>

