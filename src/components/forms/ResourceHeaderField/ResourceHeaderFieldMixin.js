export default {
    name: 'ResourceHeaderFieldMixin',
    methods: {
        addResourceHeaderItem(collection) {
            collection.push({ name: '', value: '' });
        },
        removeResourceHeaderItem(collection, index) {
            return collection.filter((elem, i) => index !== i);
        }
    }
};