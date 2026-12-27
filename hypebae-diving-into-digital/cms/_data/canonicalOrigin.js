const { domain } = require('./settings/site.json');

// Keep the campaign's canonical host independent of the legacy RSS item IDs.
module.exports = (domain || 'https://diving-into-digital.hypebae.com').replace(/\/+$/, '');
