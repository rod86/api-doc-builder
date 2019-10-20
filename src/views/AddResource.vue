<template>
    <Layout>
        <template v-slot:title>Add Resource</template>
        <template v-slot:content>
            <ResourceForm 
                :formData="resource" 
                :processing="isProcessing"
                @submit-resource="submit" />
        </template>
    </Layout>
</template>

<script>
import ApiDocBuilderClient from '../lib/ApiDocBuilderClient';
import NotificationMixin from '../components/global/NotificationMixin';
import ResourceForm from '../components/resources/ResourceForm';

export default {
    name: 'AddResource',
    components: {
        ResourceForm
    },
    mixins: [
        NotificationMixin
    ],
    data: () => {
        return {
            isProcessing: false,
            resource: {
                name: '',
                description: '',
                method: 'GET',
                url: '',
                headers: {},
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
        }
    }
}
</script>