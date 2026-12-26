const Page = {

    Base: `https://highbitentertainment.github.io`,

    General: `${Page.Base}/general.html`,
    About: `${Page.Base}/about.html`,

    Development: {
        UnityFramework: {
            Docs: {
                ChangeLog: `${Page.Base}/development/unity-framework/docs/change-log.html`,
                Documentation: `${Page.Base}/development/unity-framework/docs/documentation.html`,
                Licenses: `${Page.Base}/development/unity-framework/docs/licenses.html`
            }
        },
        Bot: {
            Discord: {
                Community: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/discord/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/discord/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/discord/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/discord/workspace/docs/privacy-policy.html`,
                    }
                },
            },
            Telegram: {
                Community: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/telegram/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/telegram/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/telegram/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/telegram/workspace/docs/privacy-policy.html`,
                    }
                },
            },
            Max: {
                Community: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/max/community/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/max/community/docs/privacy-policy.html`,
                    }
                },
                Workspace: {
                    Docs: {
                        TermsOfService: `${Page.Base}/development/bot/max/workspace/docs/terms-of-service.html`,
                        PrivacyPolicy: `${Page.Base}/development/bot/max/workspace/docs/privacy-policy.html`,
                    }
                },
            }
        },
    },
    
};

// PageController.Redirect(Page.Development.Bot.Discord.Workspace.Docs.TermsOfService)
PageController.Redirect("https://highbitentertainment.github.io/development/bot/discord/community/docs/terms-of-service.html")


class PageController 
{
    Redirect(URI) { window.location.replace(URL) }
}