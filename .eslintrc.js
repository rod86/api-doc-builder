const isProductionEnv = process.env.NODE_ENV === "production";

module.exports = {
    root: true,
    env: {
        node: true,
        es6: true
    },
    extends: [
      "plugin:vue/essential",
      "eslint:recommended"
    ],
    parserOptions: {
        parser: "babel-eslint"
    },
    rules: {
        "no-console": isProductionEnv ? "error" : "off",
        "no-debugger": isProductionEnv ? "error" : "off"
    }
};