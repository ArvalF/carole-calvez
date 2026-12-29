"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendAdminInvitations = sendAdminInvitations;
async function sendInvitation(strapi, { email, registrationToken }) {
    const url = `${strapi.config.get('admin.absoluteUrl')}/auth/register?registrationToken=${registrationToken}`;
    try {
        await strapi.plugin('email').service('email').send({
            to: email,
            subject: 'Votre accès à l’administration du site',
            text: [
                'Bonjour,',
                'Un compte vient d’être créé pour vous sur l’administration du site.',
                `Pour choisir votre mot de passe et activer le compte, ouvrez ce lien :\n${url}`,
                'Ce lien est personnel, ne le transférez pas.',
            ].join('\n\n'),
            html: [
                '<p>Bonjour,</p>',
                '<p>Un compte vient d’être créé pour vous sur l’administration du site.</p>',
                `<p><a href="${url}">Choisir mon mot de passe et activer le compte</a></p>`,
                `<p>Si le lien ne s’ouvre pas, copiez cette adresse dans votre navigateur :<br>${url}</p>`,
                '<p>Ce lien est personnel, ne le transférez pas.</p>',
            ].join('\n'),
        });
        strapi.log.info('[invitation] Mail d’invitation envoyé');
    }
    catch (error) {
        // Serveur SMTP injoignable : le message est vide, seul le code (ECONNREFUSED…) est renseigné
        const { message, code } = error;
        strapi.log.error(`[invitation] Mail non envoyé (transmettre le lien affiché dans l’admin) : ${message || code}`);
    }
}
function sendAdminInvitations(strapi) {
    strapi.db.lifecycles.subscribe({
        models: ['admin::user'],
        afterCreate({ result }) {
            const user = result;
            // Le premier administrateur choisit son mot de passe à la création : rien à activer
            if (user.isActive || !user.registrationToken)
                return;
            // Sans await : un serveur SMTP lent ne doit pas bloquer la création du compte
            void sendInvitation(strapi, user);
        },
    });
}
