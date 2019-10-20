<template>
    <Layout>
        <template v-slot:title>Edit Resource</template>
        <template v-slot:content>
            <Spinner v-if="isLoading" />
            <ResourceForm 
                :formData="resource" 
                :processing="isProcessing"
                @submit-resource="submit"
                v-if="!isLoading" />
        </template>
    </Layout>
</template>

<script>
import ApiDocBuilderClient from '../lib/ApiDocBuilderClient';
import NotificationMixin from '../components/global/NotificationMixin';
import ResourceForm from '../components/resources/ResourceForm';

export default {
    name: 'EditResource',
    components: {
        ResourceForm
    },
    mixins: [NotificationMixin],
    data: () => {
        return {
            isLoading: false,
            isProcessing: false,
            resource: {}
        };
    },
    mounted() {
        this.isLoading = true;
        const client = new ApiDocBuilderClient();
        client.getResourceById(this.$route.params.name)
            .then(res => this.resource = res.data)
            .catch(() => this.notifyError('Error loading resource data.'))
            .finally(() => this.isLoading = false);
    },
    methods: {
        submit(data) {
            this.isProcessing = true;
            const client = new ApiDocBuilderClient();
            client.updateResource(this.$route.params.name, data)
                .then(() => {
                    this.$router.push({ name: 'resources' });
                })
                .catch(() => this.notifyError('Error updating resource.'))
                .finally(() => this.isProcessing = false );
        }
    }
}
</script>