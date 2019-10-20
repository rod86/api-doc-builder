import axios from 'axios';

class ApiDocBuilderClient {
    constructor() {
        this.client = axios.create({
            baseURL: ' http://localhost:3000',
            headers: {
                'Content-Type': 'application/json'
            }
        }); 
    }

    getApiConfig() {
        return this.client.get('/config');
    }

    saveApiConfig(data) {
        return this.client.put('/config', data);
    }

    getResources() {
        return this.client.get('/resources');
    }
    
    getResourceById(id) {
        return this.client.get(`/resources/${id}`)
    }

    updateResource(id, data) {
        return this.client.put(`/resources/${id}`, data);
    }

    deleteResource(id) {
        return this.client.delete(`/resources/${id}`);
    }

    createResource(data) {
        return this.client.post('/resources', {
            id: data.name,
            ...data
        });
    }
}

export default ApiDocBuilderClient;