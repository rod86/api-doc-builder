
const defaultOptions = {

    okVariant: 'success',
    headerClass: 'border-bottom-0',
    footerClass: 'pt-0 border-top-0',
    centered: true
};

const modal = (obj, message, options) => {
    const opt = {
        ...defaultOptions,
        ...options
    };

    return obj.$bvModal.msgBoxConfirm(message, opt);
};

export default {
    name: 'ModalsMixin',
    methods: {
        modalConfirmDanger(message) {
            return modal(this, message, {
                okVariant: "danger",
                okTitle: "Yes",
                cancelTitle: "No"
            });
        }
    }
}