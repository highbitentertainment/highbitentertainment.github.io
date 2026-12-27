

// Redirect(Page.Development.Bot.Discord.Workspace.Docs.TermsOfService)
Redirect()
// Redirect("https://highbitentertainment.github.io/development/bot/discord/workspace/docs/terms-of-service.html")

//${Page.Base}

function Redirect() { window.location.pathname = `https://highbitentertainment.github.io/development/bot/discord/workspace/docs/terms-of-service.html` }

// https://highbitentertainment.github.io/development/bot/discord/workspace/docs/terms-of-service.html


const Page = {

    Base: `https://highbitentertainment.github.io`,

    General: `/general.html`,
    About: `/about.html`,

    Development: {
        UnityFramework: {
            Docs: {
                ChangeLog: `/development/unity-framework/docs/change-log.html`,
                Documentation: `/development/unity-framework/docs/documentation.html`,
                Licenses: `/development/unity-framework/docs/licenses.html`
            }
        },
        Bot: {
            Discord: {
                Community: {
                    Docs: {
                        TermsOfService: `/development/bot/discord/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/discord/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `/development/bot/discord/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/discord/workspace/docs/privacy-policy.html`,
                    }
                },
            },
            Telegram: {
                Community: {
                    Docs: {
                        TermsOfService: `/development/bot/telegram/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/telegram/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `/development/bot/telegram/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/telegram/workspace/docs/privacy-policy.html`,
                    }
                },
            },
            Max: {
                Community: {
                    Docs: {
                        TermsOfService: `/development/bot/max/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/max/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `/development/bot/max/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `/development/bot/max/workspace/docs/privacy-policy.html`,
                    }
                },
            }
        },
    },
    
};