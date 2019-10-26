import NotificationMixin from './NotificationMixin';

export default {
    name: 'FormValidationMixin',
    mixins: [NotificationMixin],
    methods: {
        validateForm() {
            this.$validator.validateAll()
                .then(valid => {
                    valid ? this.onValidationSuccess() : this.onValidationFail();
                });
        },
        validationState(field) {
            if (
                this.veeFields[field] &&
                (this.veeFields[field].dirty || this.veeFields[field].validated)
            ) {
                return this.veeErrors.has(field) ? false : null;
            }

            return null;
        },
        validationRules(field) {
             return this.validation[field] || {};
        },
        hasError(field) {
             console.log(`${field} has error`);
        },
        getError(field) {
             console.log(`${field} error message`);
        },
        onValidationFail() {
            this.notifyError('Form data is invalid.');
        },
        onValidationSuccess() {
            console.log('Form is valid');
        }
    },
    computed: {
        hasValidation() {
            return this.hasOwnProperty('validation') && Object.keys(this.validation).length > 0;
        }
    }
};