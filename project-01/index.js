const http = require("http");
const url = require("url");
const fs = require(`fs`);
const { parse } = require("path");

const replaceTemplate = (temp, product) => {
  let output = temp.replace(/{%productName%}/g, product.productName);
  output = output.replace(/{%image%}/g, product.image);
  output = output.replace(/{%price%}/g, product.price);
  output = output.replace(/{%from%}/g, product.from);
  output = output.replace(/{%nutrients%}/g, product.nutrients);
  output = output.replace(/{%quantity%}/g, product.quantity);
  output = output.replace(/{%description%}/g, product.description);
  output = output.replace(/{%ID%}/g, product.id);
  if (!product.organic)
    output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic");

  return output;
};

const tempOverview = fs.readFileSync(
  "./template/template-overview.html",
  "utf-8"
);
const tempCard = fs.readFileSync("./template/template-card.html", "utf-8");
const tempProduct = fs.readFileSync(
  `./template/template-product.html`,
  `utf-8`
);
const data = fs.readFileSync(`./data.json`, `utf-8`);
const dataObject = JSON.parse(data);

// Server PAge
const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);

  if (pathname === `/` || pathname === `/overview`) {
    res.writeHead(200, { "Content-Type": "text/html" });

    const cardsHtml = dataObject
      .map((ele) => replaceTemplate(tempCard, ele))
      .join("");

    const output = tempOverview.replace(`{%PRODUCT_CARDS%}`, cardsHtml);
    res.end(output);
    // Product Page
  } else if (pathname === `/product`) {
    res.writeHead(200, { "Content-Type": "text/html" });
    const product = dataObject[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
    // API Page
  } else if (pathname === `/api`) {
    res.end(data);

    // Not Found Page
  } else {
    res.writeHead(404);
    res.end("server is not found");
  }
});

server.listen(8001, `127.0.0.1`, () => {
  console.log("listening on port 8001");
});
