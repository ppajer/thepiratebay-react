import Parser from "../../lib/Parser";

const HTML = {
  SEARCH: '',
  INFO: '',
  INVALID: '<html></html>'
}

test('Can parse torrent', () => {
  const torrent = Parser.parseSearch(HTML.SEARCH);
})

test('Can parse torrent info pages', () => {
  const torrent = Parser.parseTorrent(HTML.INFO);
})

test("Can't parse torrents from empty content", () => {
  expect(Parser.parseSearch(HTML.INVALID)).toBeInstanceOf(null);
});
