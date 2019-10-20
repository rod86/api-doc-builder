<template>
    <b-row class="resources-list" v-if="resources.length">
        <b-col md="6" v-for="resource in resources" :key="resource.name">
            <div class="bg-light mr-1 mb-3 py-3 px-4 shadow-sm">
                <b-row align-h="between">
                    <b-col cols="9">
                        <ResourceMethod :method="resource.method" />
                        {{ resource.url }}
                        <small class="d-block text-secondary mt-2">{{ resource.description }}</small>
                    </b-col>
                    <b-col cols="2" class="resource-actions" v-if="hasResourceActionsSlot">
                        <slot name="resource-actions" :resource="resource" />
                    </b-col>
                </b-row>
            </div>
        </b-col>
    </b-row>
    <p v-else class="text-muted">This API has no resources.</p>
</template>

<script>
import ResourceMethod from './ResourceMethod';

export default {
    name: 'ResourcesList',
    components: {
        ResourceMethod
    },
    props: {
        resources: Array
    },
    data: () => {
        return {
            isProcessing: false
        };
    },
    computed: {
        hasResourceActionsSlot() {
            return !!this.$slots['resource-actions'] || !!this.$scopedSlots['resource-actions'];
        }
    }
}
</script>

<style scoped>
.resource-actions {
    text-align: right;
}
.resource-actions a {
    margin-left: .8em;
}
.resource-actions a:first-child {
    margin-left: 0;
}
</style>