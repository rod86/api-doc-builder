<template>
    <Layout>
        <template v-slot:title>Config</template>
        <template v-slot:content>
            <Spinner v-if="isLoading" />
            <b-form @submit.prevent="validateForm" v-if="!isLoading">
                <b-form-group label="Name">
                    <b-form-input
                        id="name"
                        name="name"
                        type="text"
                        v-model="form.name"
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
                        v-model="form.description"
                        v-validate="validationRules('description')"
                        :state="validationState('description')"
                        />
                    <template v-slot:invalid-feedback>
                        {{ veeErrors.first('description') }}
                    </template>
                </b-form-group>
                <b-form-group label="Version">
                    <b-form-input
                        id="version"
                        name="version"
                        type="text"
                        v-model="form.version"
                        v-validate="validationRules('version')"
                        :state="validationState('version')"
                        />
                    <template v-slot:invalid-feedback>
                        {{ veeErrors.first('version') }}
                    </template>
                </b-form-group>
                <b-form-group label="API Url">
                    <b-form-input
                        id="api_url"
                        name="api_url"
                        type="url"
                        v-model="form.api_url"
                        v-validate="validationRules('api_url')"
                        :state="validationState('api_url')"
                        />
                    <template v-slot:invalid-feedback>
                        {{ veeErrors.first('api_url') }}
                    </template>
                </b-form-group>
                <b-form-group label="Scheme">
                    <b-form-radio-group
                        id="btn-radios-1"
                        v-model="form.scheme"
                        :options="schemeOptions"
                        name="scheme"
                        v-validate="validationRules('scheme')"
                        :state="validationState('scheme')">
                        <b-form-invalid-feedback :state="validationState('scheme')">
                            {{ veeErrors.first('scheme') }}
                        </b-form-invalid-feedback>
                    </b-form-radio-group>
                </b-form-group>

                <b-button type="submit" variant="primary" :disabled="isProcessing">
                    <b-spinner small v-if="isProcessing" />
                    Save
                </b-button>
            </b-form>
        </template>
    </Layout>
</template>

<script>
import FormValidationMixin from '../components/global/FormValidationMixin';
import ApiDocBuilderClient from '../lib/ApiDocBuilderClient';

export default {
    name: 'Config',
    mixins: [FormValidationMixin],
    data: () => {
        return {
            isLoading: false,
            isProcessing: false,
            form: {
                name: '',
                description: '',
                version: '',
                api_url: '',
                scheme: 'http'
            },
            schemeOptions: [
                { text: 'Http', value: 'http' },
                { text: 'Https', value: 'https' },
            ],
            validation: {
                name: {
                    required: true
                },
                description: {
                    required: true
                },
                version: {
                    required: true
                },
                api_url: {
                    required: true, 
                    url: {
                        require_protocol: true,
                        require_tld: false
                    }
                },
                scheme: {
                    required: true
                }
            }
        };
    },
    mounted: function () {
        this.isLoading = true;
        const client = new ApiDocBuilderClient();
        client.getApiConfig()
            .then(res => this.form = res.data)
            .catch(() => this.notifyError('Error loading API settings.'))
            .finally(() => this.isLoading = false );
    },
    methods: {
        onValidationSuccess() {
            this.isProcessing = true;
            const client = new ApiDocBuilderClient();
            client.saveApiConfig(this.form)
                .then(() => this.notifySuccess('Api Configuration saved successfully.'))
                .catch(() => this.notifyError('Error saving Api Configuration.'))
                .finally(() => this.isProcessing = false );
        }
    }
}
</script>