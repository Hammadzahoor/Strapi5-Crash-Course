'use strict';

/**
 * `homepage-populate` middleware
 *
 */

const populate = {
  blocks: {
    on: {
      "blocks.hero": {
        populate: {
          links: true,
          image: {
            fields: ["alternativeText", "url"],
          },
          stats: true,
        }
      },
      "blocks.section-heading": true,
      "blocks.section-with-image": {
        populate: {
          image: {
            fields: ["alternativeText", "url"],
          },
        }
      },
      "blocks.card-grid": {
        populate: {
          cards: {
            populate: {
              image: {
                fields: ["alternativeText", "url"],
              },
            }
          },
        }
      },
      "blocks.featured-projects": {
        populate: {
          projects: {
            populate: {
              image: {
                fields: ["alternativeText", "url"],
              },
            }
          },
          cta: true,
        }
      },
      "blocks.featured-reviews": {
        populate: {
          reviews: true,
        }
      },
      "blocks.cta-section": {
        populate: {
          BtnCTA: true,
          links: {
            populate: {
              image: {
                fields: ["alternativeText", "url"],
              },
            }
          }
        }
      }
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
    strapi.log.info('In homepage-populate middleware.');

    await next();
  };
};
