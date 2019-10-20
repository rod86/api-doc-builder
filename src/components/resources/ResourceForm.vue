<template>
    <div>
        <b-form @submit.prevent="validateForm">
            <b-form-group label="Name">
                <b-form-input
                    id="name"
                    name="name"
                    type="text"
                    v-model="formData.name"
                    v-validate="validationRules('name')"
                    :state="validationState('name')"
                    />
                <template v-slot:invalid-feedback>
                    {{ veeErrors.first('name') }}
                </template>
            </b-form-group>

            <b-form-group label="Description">
                <b-form-input
                    id="description"
                    name="description"
                    type="text"
                    v-model="formData.description"
                    v-validate="validationRules('description')"
                    :state="validationState('description')"
                    />
                <template v-slot:invalid-feedback>
                    {{ veeErrors.first('description') }}
                </template>
            </b-form-group>

            <b-form-group label="Url">
                <b-input-group>
                    <template v-slot:prepend>
                        <b-form-select v-model="formData.method" :options="httpMethods"></b-form-select>
                    </template>   
                    <b-form-input
                        id="url"
                        name="url"
                        type="text"
                        v-model="formData.url"
                        v-validate="validationRules('url')"
                        :state="validationState('url')"
                        />
                    <b-form-invalid-feedback>
                        {{ veeErrors.first('url') }}
                    </b-form-invalid-feedback>
                </b-input-group>
            </b-form-group>

            <b-button type="submit" variant="primary" :disabled="processing">
                <b-spinner small v-if="processing" />
                Save
            </b-button>
        </b-form>
    </div>
</template>

<script>
import FormValidationMixin from '../global/FormValidationMixin';

export default {
    name: 'ResourceForm',
    mixins: [FormValidationMixin],
    props: {
        formData: {
            type: Object,
            required: true
        },
        processing: {
            type: Boolean,
            default: () => false
        }
    },
    data: () => {
        return {
            validation: {
                name: {
                    required: true
                },
                description: {
                    required: true
                },
                url: {
                    required: true
                }
            },
            httpMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
        };
    },
    methods: {
        onValidationSuccess() {
            this.$emit('submit-resource', this.formData);
        }
    }
}
</script>