<template>
    <b-card 
        header="Default" 
        header-class="py-2" 
        footer-class="py-2" 
        body-class="p-0"
        footer-bg-variant="transparent"
        class="mb-4">
        <template v-slot:header>
            <div class="h6 mb-0">{{ title }}</div>
        </template>
        <b-list-group flush>
            <b-list-group-item v-for="(item, index) in items" :key="index">
                <slot name="field-repeater-item" :item="{ item, index }" />
            </b-list-group-item>
        </b-list-group>
        <template v-slot:footer>
            <b-button variant="outline-primary" size="sm" @click="$emit('add-item')" class="px-4">
                Add
            </b-button>
        </template>
    </b-card>
</template>

<script>
export default {
    name: 'FieldRepeater',
    props: {
        title: {
            type: String,
            required: true
        },
        items: {
            type: Array,
            required: true
        }
    }
}
</script>