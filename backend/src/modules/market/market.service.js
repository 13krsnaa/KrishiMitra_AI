const axios = require('axios');
const config = require('../../config');
const prisma = require('../../config/database');

class MarketService {
  constructor() {
    this.apiKey = config.govApi.apiKey;
    this.resourceId = config.govApi.resourceId;
    this.baseUrl = config.govApi.baseUrl;
  }

  /**
   * Get mandi prices from data.gov.in AGMARKNET API
   */
  async getMandiPrices({ commodity, state, district, market, limit = 50, offset = 0, sort }) {
    try {
      const params = {
        'api-key': this.apiKey,
        format: 'json',
        limit: parseInt(limit),
        offset: parseInt(offset),
      };

      // Add filters
      if (commodity) params['filters[commodity]'] = commodity;
      if (state) params['filters[state]'] = state;
      if (district) params['filters[district]'] = district;
      if (market) params['filters[market]'] = market;

      // Sort by latest
      if (sort === 'latest') {
        params['sort[arrival_date]'] = 'desc';
      }

      const url = `${this.baseUrl}/resource/${this.resourceId}`;
      const response = await axios.get(url, { params, timeout: 15000 });

      const data = response.data;

      // Cache results
      if (data.records && data.records.length > 0) {
        this.cacheResults(data.records).catch(err =>
          console.error('Cache error:', err.message)
        );
      }

      return {
        records: data.records || [],
        total: data.total || data.count || 0,
        offset: parseInt(offset),
        limit: parseInt(limit),
        source: 'AGMARKNET (data.gov.in)',
      };
    } catch (error) {
      console.error('AGMARKNET API Error:', error.message);

      // Fallback to cache
      const cached = await this.getCachedPrices({ commodity, state });
      if (cached.length > 0) {
        return {
          records: cached,
          total: cached.length,
          source: 'Cache (API temporarily unavailable)',
        };
      }

      throw Object.assign(new Error('Market price data temporarily unavailable'), { statusCode: 503 });
    }
  }

  /**
   * Search commodities
   */
  async searchCommodity(query) {
    try {
      const params = {
        'api-key': this.apiKey,
        format: 'json',
        limit: 100,
        'filters[commodity]': query,
        'sort[arrival_date]': 'desc',
      };

      const url = `${this.baseUrl}/resource/${this.resourceId}`;
      const response = await axios.get(url, { params, timeout: 15000 });

      return {
        records: response.data.records || [],
        total: response.data.total || 0,
        query,
      };
    } catch (error) {
      console.error('Search Error:', error.message);
      throw Object.assign(new Error('Search service temporarily unavailable'), { statusCode: 503 });
    }
  }

  /**
   * Get price trends for a commodity
   */
  async getPriceTrends(commodity, state, days = 30) {
    try {
      const params = {
        'api-key': this.apiKey,
        format: 'json',
        limit: 500,
        'filters[commodity]': commodity,
        'sort[arrival_date]': 'desc',
      };

      if (state) params['filters[state]'] = state;

      const url = `${this.baseUrl}/resource/${this.resourceId}`;
      const response = await axios.get(url, { params, timeout: 15000 });
      const records = response.data.records || [];

      // Group by date and calculate averages
      const dateMap = {};
      records.forEach(r => {
        const date = r.arrival_date;
        if (!dateMap[date]) {
          dateMap[date] = { prices: [], count: 0 };
        }
        dateMap[date].prices.push(parseFloat(r.modal_price) || 0);
        dateMap[date].count++;
      });

      const trends = Object.entries(dateMap).map(([date, data]) => ({
        date,
        avgPrice: Math.round(data.prices.reduce((a, b) => a + b, 0) / data.prices.length),
        sampleCount: data.count,
      })).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, days);

      return {
        commodity,
        state: state || 'All India',
        trends,
      };
    } catch (error) {
      console.error('Trends Error:', error.message);
      throw Object.assign(new Error('Price trends unavailable'), { statusCode: 503 });
    }
  }

  /**
   * Cache market prices in DB
   */
  async cacheResults(records) {
    const cacheData = records.slice(0, 50).map(r => ({
      commodity: r.commodity || '',
      state: r.state || '',
      district: r.district || '',
      market: r.market || '',
      variety: r.variety || '',
      minPrice: r.min_price || '',
      maxPrice: r.max_price || '',
      modalPrice: r.modal_price || '',
      arrivalDate: r.arrival_date || '',
      unit: 'Quintal',
    }));

    // Delete old cache for these commodities
    const commodities = [...new Set(cacheData.map(c => c.commodity))];
    for (const commodity of commodities) {
      await prisma.marketPriceCache.deleteMany({
        where: { commodity },
      });
    }

    // Insert new cache
    await prisma.marketPriceCache.createMany({
      data: cacheData,
    });
  }

  /**
   * Get cached prices
   */
  async getCachedPrices({ commodity, state }) {
    const where = {};
    if (commodity) where.commodity = commodity;
    if (state) where.state = state;

    return prisma.marketPriceCache.findMany({
      where,
      orderBy: { fetchedAt: 'desc' },
      take: 50,
    });
  }
}

module.exports = new MarketService();
