export const environment = {
  production: true,
  newsApi: {
    baseUrl: 'https://newsapi.org/v2',
    apiKey: '57a215be113b401e9913c0e3e26bf3b2', // api key q me da esa vaina al registrarme
    endpoints: {
      everything: '/everything',
      topHeadlines: '/top-headlines',
      sources: '/top-headlines/sources'
    }
  },
  countriesApiUrl: 'https://countriesnow.space/api/v0.1/countries/flag/unicode'
};
