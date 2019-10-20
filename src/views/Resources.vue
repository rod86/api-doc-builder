<template>
    <Layout>
        <template v-slot:title>Resources</template>
        <template v-slot:content>
            <Spinner v-if="isLoading" />
            <b-row v-if="!isLoading" class="mb-4">
                <b-col>
                    <b-button variant="primary" :to="{name: 'resources_add'}">
                        Add Resource
                    </b-button>
                </b-col>
            </b-row>
            <ResourcesList :resources="resources" v-if="!isLoading">
                <template v-slot:resource-actions="{ resource }">
                    <b-link :to="{ name: 'resources_edit', params: { name: resource.id } }">
                        <font-awesome-icon icon="pen" />
                    </b-link>
                    <b-link href="#" @click.prevent="deleteResource(resource.id)">
                        <font-awesome-icon icon="trash" />
                    </b-link>
                </template>
            </ResourcesList>
        </template>
    </Layout>  
</template>

<script>
import ApiDocBuilderClient from '../lib/ApiDocBuilderClient';
import ResourcesList from '../components/resources/ResourcesList';
import NotificationMixin from '../components/global/NotificationMixin';
import ModalsMixin from '../components/global/ModalsMixin';

export default {
    name: 'Resources',
    mixins: [
        NotificationMixin,
        ModalsMixin
    ],
    data: () => {
        return {
            isLoading: false,
            resources: []
        };
    },
    components: {
        ResourcesList
    },
    mounted: function () {
        this.isLoading = true;
        const client = new ApiDocBuilderClient();
        client.getResources()
            .then(res => this.resources = res.data)
            .catch(() => this.notifyError('Error fetching resources'))
            .finally(() => this.isLoading = false);
    },
    methods: {
        deleteResource: function(id) {
            this.modalConfirmDanger('Delete resource?')
                .then(value => {
                    if (value) {
                        const client = new ApiDocBuilderClient();
                        client.deleteResource(id)
                            .then(() => {
                                this.resources = this.resources.filter(item => item.id !== id);
                            })
                            .catch(() => this.notifyError('Error deleting resource.'));
                    }
                })
                .catch(err => console.error(err));
        }
    }
}
</script>