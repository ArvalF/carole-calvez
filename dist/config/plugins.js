"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const allowedMediaTypes = [
    'image/*',
    'video/*',
    'audio/*',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.*',
    'text/plain',
    'text/csv',
];
const deniedTypes = [
    'image/svg+xml',
    'application/vnd.microsoft.portable-executable',
    'application/x-msdownload',
    'application/x-msdos-program',
    'application/x-executable',
    'application/x-dosexec',
    'application/x-sh',
    'text/x-shellscript',
    'application/x-mach-binary',
];
const config = ({ env }) => ({
    'users-permissions': {
        config: {
            jwtManagement: 'refresh',
            sessions: {
                httpOnly: true,
            },
        },
    },
    upload: {
        config: {
            security: {
                allowedTypes: allowedMediaTypes,
                deniedTypes,
            },
        },
    },
    // Envoi des mails par SMTP (invitations, mot de passe oublié) : variables SMTP_* du .env
    email: {
        config: {
            provider: 'nodemailer',
            providerOptions: {
                host: env('SMTP_HOST'),
                port: env.int('SMTP_PORT', 465),
                // 465 : TLS dès la connexion ; autres ports (587) : STARTTLS
                secure: env.int('SMTP_PORT', 465) === 465,
                // Jamais de mot de passe envoyé en clair
                requireTLS: Boolean(env('SMTP_USERNAME')),
                // Sans identifiant (serveur SMTP de test local), pas d'authentification
                auth: env('SMTP_USERNAME')
                    ? { user: env('SMTP_USERNAME'), pass: env('SMTP_PASSWORD') }
                    : undefined,
            },
            settings: {
                defaultFrom: env('SMTP_FROM', env('SMTP_USERNAME')),
            },
        },
    },
    // Tri des entrées par glisser-déposer : ajouter un champ entier `sortOrder` au collection type
    'sortable-entries': {
        enabled: true,
    },
});
exports.default = config;
