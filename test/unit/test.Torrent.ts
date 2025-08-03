import Torrent from "../../lib/Torrent";

const TEST_DATA = {
  name: "TEST",
  uploadDate: new Date(),
  size: 1024,
  seeders: 10,
  leechers: 100,
  relativeLink: "/test",
  link: "https://thepiratebay.org/test",
  id: "123456789",
  magnetLink: "magnet:?xt=urn:btih:123456789",
  uploader: "TEST",
  uploaderLink: "https://thepiratebay.org/user/TEST",
  vip: true,
  trusted: true,
};

test("Can create Torrent", () => {
  const torrent = new Torrent(TEST_DATA);
  expect(torrent).toBeInstanceOf(Torrent);
});

test("Can check if torrent is verified", () => {
  const torrent = new Torrent(TEST_DATA);
  expect(torrent.isVerified).toBe(true);
});
