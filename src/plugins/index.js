import Vue from 'vue';

// Bootstrap
import BootstrapVue from 'bootstrap-vue';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-vue/dist/bootstrap-vue.css';

// VeeValidate
import VeeValidate from 'vee-validate';
Vue.use(BootstrapVue);
Vue.use(VeeValidate, {
    events: '',
    inject: true,
    fieldsBagName: 'veeFields',
    errorBagName: 'veeErrors'
});

// Font Awesome
import { library } from '@fortawesome/fontawesome-svg-core';
import { faPen, faTrash, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

library.add(faPen);
library.add(faTrash);
library.add(faTimes);
Vue.component('font-awesome-icon', FontAwesomeIcon);

