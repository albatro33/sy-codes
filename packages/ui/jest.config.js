export default {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  roots: ["<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.(ts|tsx)", "**/*.(test|spec).(ts|tsx)"],
  collectCoverageFrom: [
    "src/**/*.(ts|tsx)",
    "!src/**/*.stories.(ts|tsx)",
    "!src/index.ts",
  ],
};

/**
 * # Husky 작동 확인
 * git add .
 * git commit -m "test commit"  # 이때 lint-staged가 실행되어야 함
 *
 * # Jest 테스트 실행
 * yarn test
 */
