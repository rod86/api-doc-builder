import Vue from 'vue';
import Router from 'vue-router';

Vue.use(Router);

const importView = page => import(`../views/${page}`);

export default new Router({
    mode: 'history',
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => importView('Home')
        },
        {
            path: '/resources',
            name: 'resources',
            component: () => importView('Resources')
        },
        {
            path: '/resources/add',
            name: 'resources_add',
            component: () => importView('AddResource')
        },
        {
            path: '/resources/edit/:name',
            name: 'resources_edit',
            component: () => importView('EditResource')
        },
        {
            path: '/config',
            name: 'config',
            component: () => importView('Config')
        }
    ]
});