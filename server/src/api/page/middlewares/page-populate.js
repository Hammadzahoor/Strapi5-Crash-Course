'use strict';

/**
 * `page-populate` middleware
 */

const populate = {
  blocks: {
    on: {
      "blocks.hero": {
        populate: {
          links: true,
          image: true,
          stats: true,
        }
      },
      "blocks.section-heading": true,
      "blocks.section-with-image": {
        populate: {
          image: true,
        }
      },
    }
  }
}

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    // console.log(ctx.query);
    console.dir(ctx.query, { depth: null });
    // add populate to the query
    ctx.query.populate = populate;
    strapi.log.info('In page-populate middleware.');

    await next();
  };
};
