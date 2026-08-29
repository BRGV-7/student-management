const js = require("@eslint/js");

module.exports = [
    {
        languageOptions: {
            globals: {
                console: "readonly",
                require: "readonly",
                module: "readonly"
            }
        }
    },
    js.configs.recommended
];