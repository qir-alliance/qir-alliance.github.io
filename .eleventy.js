const { DateTime } = require("luxon");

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
    return content.replace(/(^|[\s<])(href|src)(\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi, (match, prefix, attr, equals, doubleQuoted, singleQuoted) => {
      const quote = doubleQuoted === undefined ? "'" : '"';
      const value = doubleQuoted ?? singleQuoted;
      if (!value) return match;
      try {
        return `${prefix}${attr}${equals}${quote}${new URL(value, base).href}${quote}`;
      } catch {
        return match;
      }
    });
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
