<template>
  <b-row>
        <b-col cols="3">
            <b-form-group class="mb-0">
                <b-form-input
                    :id="`${prefix}-name`"
                    :name="`${prefix}-name`"
                    type="text"
                    v-model="value.name"
                    />
            </b-form-group>
        </b-col>
        <b-col cols="6">
            <b-form-group class="mb-0">
                <b-form-input
                    :id="`${prefix}-value`"
                    :name="`${prefix}-value`"
                    type="text"
                    v-model="value.value"
                    />
            </b-form-group>
        </b-col>
        <b-col cols="2">
            <b-button variant="danger" @click="$emit('remove-header')">
                <font-awesome-icon icon="times" />
            </b-button>
        </b-col>
    </b-row>
</template>

<script>
import FormValidationMixin from './../../global/FormValidationMixin';

export default {
    name: 'ResourceHeaderField',
    mixins: [
        FormValidationMixin
    ],
    props: {
        index: {
            type: String,
            required: true
        },
        value: {
            type: Object,
            required: true
        }
    },
    computed: {
        prefix() {
            return `header-${this.index}`;
        }
    }
}
</script>