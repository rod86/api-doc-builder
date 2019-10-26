<template>
    <div id="app">
        <router-view />
    </div>
</template>

<script>
import Vue from 'vue';
import Layout from './components/layout/Layout';
import Spinner from './components/global/Spinner';
import FieldRepeater from './components/forms/FieldRepeater';

Vue.component('Layout', Layout);
Vue.component('Spinner', Spinner);
Vue.component('FieldRepeater', FieldRepeater);

export default {
    name: 'App'
};
</script>

