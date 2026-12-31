// Tests for the checkout page. Run with: node --test
// They run the real script from index.html against a small stand-in for the browser.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const SHOP = script.match(/var SHOP = "([^"]+)"/)[1];

function element() {
  return {
    innerHTML: "",
    textContent: "",
    children: [],
    appendChild(child) { this.children.push(child); },
  };
}

function open(search) {
  const byId = { title: element(), lead: element(), items: element(), coupon: element() };
  const couponText = element();
  const page = { redirect: null, byId, couponText };
  vm.runInNewContext(script, {
    URLSearchParams,
    window: { location: { search, replace(url) { page.redirect = url; } } },
    document: {
      getElementById: (id) => byId[id],
      querySelector: () => couponText,
      createElement: element,
    },
  });
  page.links = byId.items.children.map((row) => row.children[1].href);
  page.labels = byId.items.children.map((row) => row.children[0].innerHTML);
  return page;
}

test("one item goes straight to its Etsy listing", () => {
  assert.equal(open("?products=etsy_1234567890:1").redirect, "https://www.etsy.com/listing/1234567890");
});

test("several items are listed with links and quantities", () => {
  const page = open("?products=etsy_1234567890:1,etsy_9876543210:2");
  assert.equal(page.redirect, null);
  assert.deepEqual(page.links, [
    "https://www.etsy.com/listing/1234567890",
    "https://www.etsy.com/listing/9876543210",
  ]);
  assert.match(page.labels[1], /Quantity: 2/);
});

test("URL-encoded links work", () => {
  assert.equal(open("?products=etsy_1234567890%3A1%2Cetsy_9876543210%3A2").links.length, 2);
});

test("a coupon is shown instead of redirecting", () => {
  const page = open("?products=etsy_1234567890:1&coupon=SAVE10");
  assert.equal(page.redirect, null);
  assert.equal(page.couponText.textContent, "SAVE10");
  assert.equal(page.links.length, 1);
});

test("coupon text is never inserted as HTML", () => {
  const page = open("?products=etsy_1234567890:1&coupon=%3Cimg%20src%3Dx%3E");
  assert.equal(page.couponText.textContent, "<img src=x>");
  assert.ok(!page.byId.coupon.innerHTML.includes("<img"));
});

test("a missing quantity counts as 1", () => {
  const page = open("?products=etsy_1234567890,etsy_9876543210:abc");
  assert.match(page.labels[0], /Quantity: 1/);
  assert.match(page.labels[1], /Quantity: 1/);
});

test("an empty link goes to the shop", () => {
  assert.equal(open("").redirect, SHOP);
});

test("invalid product IDs are ignored", () => {
  for (const id of ["1234567890", "etsy_abc", "etsy_123", "https://example.com"]) {
    assert.equal(open("?products=" + encodeURIComponent(id) + ":1").redirect, SHOP);
  }
});
