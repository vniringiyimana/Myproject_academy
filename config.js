// config.js

const config = {
    fields: {
        username: {
            type: 'string',
            required: true,
            maxLength: 50
        },
        email: {
            type: 'string',
            required: true,
            format: 'email',
            maxLength: 100
        },
        password: {
            type: 'string',
            required: true,
            minLength: 8
        }
    },
    roles: [
        'admin',
        'editor',
        'viewer'
    ],
    userDataManagement: {
        canCreate: true,
        canRead: true,
        canUpdate: true,
        canDelete: false
    }
};

module.exports = config;