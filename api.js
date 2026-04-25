const API = (() => {
  const BASE = 'https://itunes.apple.com/search';

  async function search(term, limit = 25) {
    const params = new URLSearchParams({
      term,
      media: 'music',
      entity: 'song',
      limit,
    });
    const res = await fetch(`${BASE}?${params}`);
    if (!res.ok) throw new Error(`iTunes API error: ${res.status}`);
    const data = await res.json();
    return data.results.filter(track => track.previewUrl);
  }

  return { search };
})();
