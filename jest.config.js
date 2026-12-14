module.exports = {
    testEnvironment: 'jsdom',
    moduleNameMapper: {
      '\\.(css|png|jpg|gif)$': '<rootDir>/__mocks__/fileMock.js'
    }
  };