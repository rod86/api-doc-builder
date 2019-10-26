<template>
    <Layout>
        <template v-slot:title>Add Resource</template>
        <template v-slot:content>
            <ResourceForm 
                :formData="resource" 
                :processing="isProcessing"
                @submit-resource="submit"
                @add-header="addResourceHeaderItem(resource.headers)"
                @remove-header="removeHeader" />
        </template>
    </Layout>
</template>

<script>
import ApiDocBuilderClient from '../lib/ApiDocBuilderClient';
import NotificationMixin from '../components/global/NotificationMixin';
import ResourceForm from '../components/resources/ResourceForm';
import ResourceHeaderFieldMixin from '../components/forms/ResourceHeaderField/ResourceHeaderFieldMixin';

export default {
    name: 'AddResource',
    components: {
        ResourceForm
    },
    mixins: [
        NotificationMixin,
        ResourceHeaderFieldMixin
    ],
    data: () => {
        return {
            isProcessing: false,
            resource: {
                name: '',
                description: '',
                method: 'GET',
                url: '',
                headers: [],
                query_parameters: {},
                request_type: 'form-data',
                request_parameters: {},
                body: '',
                responses: []
            }
        };
    },
    methods: {
        submit(data) {
            this.isProcessing = true;
            const client = new ApiDocBuilderClient();
            client.createResource(data)
                .then(() => {
                    this.$router.push({ name: 'resources' });
                })
                .catch(() => this.notifyError('Error creating resource.'))
                .finally(() => this.isProcessing = false );
        },
        removeHeader(index) {
            this.resource.headers = this.removeResourceHeaderItem(this.resource.headers, index);
        }
    }
}
</script>