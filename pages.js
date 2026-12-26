const _baseURL = "https://highbitentertainment.github.io";

// [PAGE] MAIN
const _generalURI = `${baseURL}/general.html`;

// [PAGE] UNITY FRAMEWORK
const _unityFrameworkChangelogURL = `${baseURL}/workshop/framework/changelog.html`;
const _unityFrameworkDocumentationURL = `${baseURL}/workshop/framework/documentation.html`;
const _unityFrameworkLicensesURL = `${baseURL}/workshop/framework/licenses.html`;

class PageController 
{
    Redirect(URI) { window.location.replace(`${baseURL}${URI}`) }
}