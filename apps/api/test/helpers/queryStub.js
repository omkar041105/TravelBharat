export function queryStub(result) {
  return {
    select() { return this; },
    sort() { return this; },
    skip() { return this; },
    limit() { return this; },
    populate() { return this; },
    lean() { return this; },
    then(resolve, reject) {
      return Promise.resolve(result).then(resolve, reject);
    },
  };
}
