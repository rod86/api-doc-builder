
const defaultOptions = {
    solid: true,
    variant: 'default',
    appendToast: true
};

const notify = (obj, message, options) => {
    const opt = {
        ...defaultOptions,
        ...options,
    };

    obj.$bvToast.toast(message, opt);
};

export default {
    name: 'NotificationMixin',
    methods: {
        notifyError(message, title) {
            notify(this, message, {
                variant: 'danger',
                title: title || null
            });
        },
        notifySuccess(message, title) {
            notify(this, message, {
                variant: 'success',
                title: title || null
            });
        },
    }
}