let $ = mdui.$

const sites = [
    {
        url: 'https://github.com/',
        name: 'Github',
        desc: '...'
    },
    {
        url: 'https://baidu.com/',
        name: '百度',
        desc: '...'
    },
    {
        url: 'https://youthredblog.netlify.app/',
        name: 'youthredblog',
        desc: '...'
    }
]

function init() {
    $.each(sites, function (index, site) {
        $('.sites').append(`<a href="${site.url}">
        <div class="site">
            <img src="${getFavSrcByApi(site.url)}"/>
            <span>${site.name}</span>
        </div>
    </a>`)
    })
}

init()
init()
init()
init()
init()
init()
init()
init()
init()

// $.each($('img'), function (index, value) {
//     // console.log(index + ':' + value.attributes.domain.value);
//     // console.log(index + ':' + $(value).attr('domain'));
//     $(value).attr('src', getFavSrcByApi($(value).attr('domain')))
// })

function getFavSrcByApi(url) {
    // return `https://favicon.im/api?url=${url}`
    // https://favicon.pub/github.com?s=128 // 32/64/128
    return `https://favicon.im/zh/${new URL(url).hostname}`
}

async function fetchFavicon(url) {
    const response = await fetch(url);
    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const iconLink = doc.querySelector("link[rel~='icon']");
    return iconLink ? iconLink.href : null;
}