// for updating query parameters in URL
export function updateParam(setSearchParams, key, value) {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev); // clone
      params.set(key, value);
      return params;
    });
  }