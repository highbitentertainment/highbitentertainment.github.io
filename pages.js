const Page = {

    Base: `https://highbitentertainment.github.io`,
    General: `${Page.GetURL(Base)}/general.html`,
    Unity: {
        Framework: {
            Changelog: `${Page.GetURL(Base)}/development/framework/docs/change-log.html`,
            Documentation: `${Page.GetURL(Base)}/development/framework/docs/documentation.html`,
            Licenses: `${Page.GetURL(Base)}/development/framework/docs/licenses.html`,
            GetURL(name) { return this[name]; }
        },
    },
    Bot: {
        Discord: {
            Community: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/discord/community/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/discord/community/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
            Workspace: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/discord/workspace/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/discord/workspace/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
        },
        Telegram: {
            Community: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/telegram/community/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/telegram/community/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
            Workspace: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/telegram/workspace/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/telegram/workspace/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
        },
        Max: {
            Community: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/max/community/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/max/community/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
            Workspace: {
                Docs: {
                    TermsOfService: `${Page.GetURL(Base)}/development/bots/max/workspace/docs/terms-of-service.html`,
                    PrivacyPolicy: `${Page.GetURL(Base)}/development/bots/max/workspace/docs/privacy-policy.html`,
                    GetURL(name) { return this[name]; }
                }
            },
        }
    },
    GetURL(name) { return this[name]; }
    
};

PageController.Redirect(Page.Bot.Discord.Workspace.Docs.GetURL(TermsOfService))

class PageController 
{
    Redirect(URI) { window.location.replace(URL) }
}