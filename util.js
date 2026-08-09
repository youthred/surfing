/**
 * 通过第三方API获取网站图标
 * @param {string} url 网址或域名，例：github.com / https://github.com
 */
function getFaviconUrl(url) {
    // return `https://favicon.im/api?url=${url}`
    // https://favicon.pub/github.com?s=128 // 32/64/128
    return `https://favicon.pub/${new URL(extractHostname(url)).hostname}?s=64`
}

/**
 * 安全解析域名，兼容【完整URL / 裸域名】
 * @param {string} input 网址或域名，例：github.com / https://github.com
 * @returns {string|null} 解析成功返回hostname，失败null
 */
function extractHostname(input) {
    let url;
    try {
        // 第一种情况：本身带协议，直接解析
        url = new URL(input);
        return url.hostname;
    } catch {
        try {
            // 第二种：裸域名，自动补上 https
            url = new URL(`https://${input}`);
            return url.hostname;
        } catch {
            try {
                // https不行再尝试http
                url = new URL(`http://${input}`);
                return url.hostname;
            } catch {
                console.error('无法解析域名：', input);
                return null;
            }
        }
    }
}

/**
 * utf8字符串 → base64
 * @param {string} str 普通utf8文本
 * @returns {string} base64
 */
function str8ToBase64(str) {
    // 先转UTF8字节，再base64，避免中文报错
    const bytes = new TextEncoder().encode(str);
    return btoa(String.fromCharCode(...bytes));
}

/**
 * base64 → utf8字符串
 * @param {string} b64 base64（自动清除换行空格，适配Gitee接口）
 * @returns {string} utf8文本
 */
function base64ToStr(b64) {
    // 关键：清除Gitee返回内容里自带的换行
    const clean = b64.replace(/\s+/g, '');
    const binary = atob(clean);
    const bytes = [];
    for (let i = 0; i < binary.length; i++) {
        bytes.push(binary.charCodeAt(i));
    }
    return new TextDecoder().decode(new Uint8Array(bytes));
}



