// APP URLS
export const BASE_URL = "https://thepiratebay.org";
export const SEARCH_URL = `${BASE_URL}/search.php`;

// REGEXP PATTERNS
export const REGEXP = {
    ID: /^\/torrent\/(\d+)/,
    UPLOAD_DATE: /Uploaded\s(?:<b>)?(.+?)(?:<\/b>)?,/,
    SIZE: /Size (.+?),/,
};

// EXTRACTOR MAPS
export const EXTRACT_SEARCH = {
    name: "a.detLink",
    uploadDate: {
        selector: "font",
        value: (el, key) => el.text().match(REGEXP.UPLOAD_DATE)[1],
    },
    size: {
        selector: "font",
        value: (el, key) => el.text().match(REGEXP.SIZE)[1],
    },
    seeders: 'td[align="right"]:first',
    leechers: 'td[align="right"]:nth-child(2)',
    relativeLink: {
        selector: "div.detName a",
        value: "href",
    },
    link: {
        selector: "div.detName a",
        value: (el, key) => BASE_URL + el.attr("href"),
    },
    id: {
        selector: "div.detName a",
        value: (el, key) =>
        String(parseInt(REGEXP.ID.exec(el.attr("href"))[1], 10)),
    },
    magnetLink: {
        selector: 'a[title="Download this torrent using magnet"]',
        value: "href",
    },
    uploader: "font .detDesc",
    uploaderLink: {
        selector: "font a",
        value: (el, key) => BASE_URL + el.attr("href"),
    },
    vip: {
        selector: 'img[title="VIP"]',
        value: (el, key) => el.attr("title") === "VIP",
    },
    trusted: {
        selector: 'img[title="Trusted"]',
        value: (el, key) => el.attr("title") === "Trusted",
    },
};

export const EXTRACT_TORRENT = {
};