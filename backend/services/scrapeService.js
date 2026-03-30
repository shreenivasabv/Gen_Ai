const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeText(url) {

  const { data } = await axios.get(url);

  const $ = cheerio.load(data);

  let text = $("body").text();

  return text;
}

module.exports = { scrapeText };