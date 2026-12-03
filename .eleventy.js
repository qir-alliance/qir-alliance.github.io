const { DateTime } = require("luxon");
const { parseDocument, DomUtils } = require("htmlparser2");

module.exports = function(eleventyConfig) {
    eleventyConfig.addGlobalData("currentYear", () => new Date().getUTCFullYear());

    /* Markdown Plugins */
    let markdownIt = require("markdown-it");
    let markdownItAnchor = require("markdown-it-anchor");
    let options = {
        html: true,
        breaks: true,
        linkify: true
    };
    let opts = {
        permalink: false
    };

    eleventyConfig.setLibrary("md", markdownIt(options)
        .use(markdownItAnchor, opts)
    );

  function filterTagList(tags) {
    return (tags || []).filter(tag => ["all", "nav"].indexOf(tag) === -1);
  }
  eleventyConfig.setDataDeepMerge(true);

  function filterTagList(tags) {
    return (tags || []).filter(tag => ["all", "nav", "post", "posts"].indexOf(tag) === -1);
  }

  // eleventyConfig.addFilter('sortByProjectOwner', values => {
  //   return values.slice().sort((a, b) => a.data.title.localeCompare(b.data.owner))
  // })

  eleventyConfig.addFilter("filterTagList", filterTagList)

  eleventyConfig.addCollection("tagList", collection => {
    const tagsObject = {}
    collection.getAll().forEach(item => {
      if (!item.data.tags) return;
      item.data.tags
        .filter(tag => !['post', 'all'].includes(tag))
        .forEach(tag => {
          if(typeof tagsObject[tag] === 'undefined') {
            tagsObject[tag] = 1
          } else {
            tagsObject[tag] += 1
          }
        });
    });

    const tagList = []
    Object.keys(tagsObject).forEach(tag => {
      tagList.push({ tagName: tag, tagCount: tagsObject[tag] })
    })
    return tagList.sort((a, b) => b.tagCount - a.tagCount)

  });


  // Add a filter using the Config API
  eleventyConfig.addWatchTarget("./src/scss/");
  eleventyConfig.addWatchTarget("./src/");
  eleventyConfig.setBrowserSyncConfig({
    reloadDelay: 400
  });

  eleventyConfig.addFilter("readableDate", dateObj => {
    return DateTime.fromJSDate(dateObj, {
      zone: 'utc'
    }).toFormat("dd LLL yyyy");
  });

  eleventyConfig.addFilter("rssDate", dateObj => DateTime.fromJSDate(dateObj, { zone: 'utc' }).toRFC2822());
  eleventyConfig.addFilter("rssContent", (content, postUrl, siteUrl) => {
    const base = new URL(postUrl, siteUrl);
    const document = parseDocument(content);
    for (const element of DomUtils.findAll(DomUtils.isTag, document.children)) {
      for (const attr of ["href", "src"]) {
        const value = element.attribs[attr];
        if (!value) continue;
        try {
          element.attribs[attr] = new URL(value, base).href;
        } catch {
          // Leave malformed URLs unchanged.
        }
      }
    }
    return DomUtils.getOuterHTML(document.children);
  });

  // https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
  eleventyConfig.addFilter('htmlDateString', (dateObj) => {
    return DateTime.fromJSDate(dateObj, {
      zone: 'utc'
    }).toFormat('yyyy-LL-dd');
  });
  return {
    dir: {
      input: "src",
      output: "dev"
    }
  };

};
